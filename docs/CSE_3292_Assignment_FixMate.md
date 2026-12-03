# CSE 3292 — Web Development Fundamentals Assignment

**Full Marks:** 10  
**Student Name:** Mohammad Furquan Uddin  
**Student ID:** [Insert Your Student ID]  
**Project Title:** FixMate — On-Demand Local Technician & Repair Service Platform  
**Tech Stack Used:** Next.js 14 (App Router), React.js 18, HTML5, CSS3 (Tailwind CSS), JavaScript (fetch API), Next.js API Route Handlers, Supabase (PostgreSQL)  
**GitHub Repository Link:** https://github.com/furquan-uddin29/FixMate  
**Live Project Link:** https://fix-mate-snowy.vercel.app  

---

## 1. HTML (2 Marks)

**A. File Location in Your Project:**  
`components/customer/BookingWizard.js` (Lines 263–309 and Lines 372–400)

**B. Form Input Fields Used in Your Project:**

| Input Name | Input Type (text, number, select, etc.) | Purpose in Project |
|---|---|---|
| `problem_title` | `<input type="text">` | Collects a short summary title of the customer's repair issue |
| `problem_description` | `<textarea>` | Collects detailed symptoms and problem information for the technician |
| `preferred_date` | `<input type="date">` | Selects the preferred service date (disables past dates using `min`) |
| `preferred_time_slot` | `<select>` | Selects the preferred arrival time window (e.g., `08:00 AM - 10:00 AM`) |
| `is_emergency` | `<input type="checkbox">` | Toggles priority emergency dispatch option |

**C. Paste Your HTML Form Code Below (10–15 lines):**

```html
<div className="space-y-4">
  <div>
    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
      Issue Summary / Title *
    </label>
    <input
      type="text"
      placeholder="e.g. Kitchen sink drain leaking under cabinet"
      value={formData.problem_title}
      onChange={(e) => setFormData({ ...formData, problem_title: e.target.value })}
      className="w-full px-4 py-3 rounded-xl border border-navy-200 text-sm text-navy-900"
    />
  </div>
  <div>
    <label className="block text-xs font-bold text-navy-700 uppercase tracking-wider mb-1.5">
      Detailed Problem Description *
    </label>
    <textarea
      rows={4}
      value={formData.problem_description}
      onChange={(e) => setFormData({ ...formData, problem_description: e.target.value })}
      className="w-full px-4 py-3 rounded-xl border border-navy-200 text-sm text-navy-900"
    />
  </div>
</div>
```

---

## 2. CSS (2 Marks)

**A. File Location in Your Project:**  
`app/globals.css` (Lines 1–25) and Tailwind utility classes inside `components/customer/BookingWizard.js` (Lines 151–167)

**B. Layout Method Used (Flexbox / Grid / Bootstrap / Tailwind):**  
Tailwind CSS (using Flexbox and CSS Grid) is used across the application. `flex items-center justify-between` aligns the booking wizard header, step progress indicators, and navigation buttons horizontally, while `grid grid-cols-1 sm:grid-cols-2 gap-4` arranges service cards, schedule inputs, and location fields responsively across desktop and mobile viewports.

**C. Paste Your CSS Code or Layout Classes Below:**

```css
:root {
  --foreground-rgb: 15, 23, 42;
  --background-rgb: 248, 250, 252;
}
body {
  color: rgb(var(--foreground-rgb));
  background-color: rgb(var(--background-rgb));
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fadeIn {
  animation: fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

**D. Attach Screenshot of Your Page UI:**  
![FixMate Book a Service UI](./screenshot-ui-book-service.png)

---

## 3. JavaScript (2 Marks)

**A. File Location in Your Project:**  
`components/customer/BookingWizard.js` (Lines 122–148 and Lines 580–594)

**B. What Does This JavaScript Code Do in Your Project? (e.g., Form validation, delete confirmation, event handling, fetch request):**  
- **Form Validation:** Checks that required inputs such as `problem_title`, `problem_description`, `customer_name`, `service_address`, and `city` are filled before allowing the user to advance between wizard steps.
- **Event Handling & Asynchronous `fetch()` API Request:** Captures the confirmation button click (`onClick={handleSubmitBooking}`) and sends an asynchronous `POST` request with the booking JSON payload to `/api/bookings`.
- **Dynamic UI Update & Redirection:** Updates loading/error state (`setSubmitting`, `setErrorMsg`) and redirects the customer to `/customer/tracking?id=...` using `router.push()` as soon as the booking is saved.

**C. Paste Your JavaScript Code Below (10–15 lines):**

```javascript
const handleSubmitBooking = async () => {
  setErrorMsg('');
  setSubmitting(true);
  try {
    const payload = { ...formData, customer_id: user?.id || 'usr-customer-01' };
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to submit booking');
    router.push(`/customer/tracking?id=${data.booking.id}`);
  } catch (err) {
    setErrorMsg(err.message);
    setSubmitting(false);
  }
};
```

---

## 4. CRUD Operations (2 Marks)

**A. Controller / Backend File Location:**  
- `app/api/bookings/route.js` (Lines 8–94 for READ and CREATE)  
- `app/api/bookings/[id]/status/route.js` (Lines 6–61 for UPDATE)  
- `app/api/bookings/[id]/route.js` (Lines 33–64 for DELETE)

**B. Database Table / Collection Name:**  
Table name: `bookings` (defined in `supabase/migrations/20240101000000_init_fixmate.sql`, backed by Supabase PostgreSQL and the server-side store in `lib/data/store.js` with columns `id`, `booking_code`, `customer_id`, `service_id`, `assigned_technician_id`, `status`, `problem_title`, `preferred_date`, `estimated_cost`).

**C. Paste Your Backend Code for Each Operation:**

1. **CREATE (Insert Data):**
```javascript
export async function POST(request) {
  const body = await request.json();
  if (!body.service_id || !body.problem_title || !body.service_address) {
    return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
  }
  const service = store.getServiceById(body.service_id);
  const estimatedCost = Number(service?.base_price || 50) + Number(service?.labor_charge || 30);
  const createdBooking = store.createBooking({
    ...body,
    service_name: service ? service.name : 'Home Service',
    estimated_cost: estimatedCost,
    status: BOOKING_STATES.REQUESTED,
  });
  return NextResponse.json({ booking: createdBooking, source: 'store' }, { status: 201 });
}
```

2. **READ (Fetch Data):**
```javascript
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const customerId = searchParams.get('customerId');
  const technicianId = searchParams.get('technicianId');
  const status = searchParams.get('status');

  const bookings = store.getBookings({ customerId, technicianId, status });
  return NextResponse.json({ bookings, source: 'store' }, { status: 200 });
}
```

3. **UPDATE (Edit Data):**
```javascript
export async function PATCH(request, { params }) {
  const { id } = params;
  const { next_status, note, actor_role } = await request.json();
  const booking = store.getBookingById(id);
  if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
  if (!isValidTransition(booking.status, next_status)) {
    return NextResponse.json({ error: 'Invalid status transition' }, { status: 400 });
  }
  const result = store.updateBookingStatus(id, next_status, note, actor_role || 'user');
  return NextResponse.json({ message: `Status updated to ${next_status}`, booking: result.booking });
}
```

4. **DELETE (Remove / Cancel Data):**
```javascript
export async function DELETE(request, { params }) {
  const { id } = params;
  const booking = store.getBookingById(id);
  if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
  if (['in_progress', 'completed'].includes(booking.status)) {
    return NextResponse.json({ error: 'Cannot cancel active or completed booking' }, { status: 400 });
  }
  const result = store.updateBookingStatus(id, BOOKING_STATES.CANCELLED, 'Customer cancelled', 'customer');
  return NextResponse.json({ message: 'Booking cancelled successfully', booking: result.booking });
}
```

**D. Attach Screenshot of Your Database Table (showing stored records):**  
![FixMate Bookings Database Records](./screenshot-database-bookings.png)

---

## 5. API / Routing (2 Marks)

**A. Route File Location:**  
`app/api/bookings/route.js` (Lines 8 and 36), `app/api/bookings/[id]/status/route.js` (Line 6), and `app/api/bookings/[id]/route.js` (Lines 6 and 33)

**B. Route & Method Table:**

| Operation | HTTP Method (GET / POST / PUT / DELETE) | URL / Route Path | Controller / Function Name |
|---|---|---|---|
| Create | `POST` | `/api/bookings` | `POST(request)` |
| Read | `GET` | `/api/bookings` | `GET(request)` |
| Update | `PATCH` | `/api/bookings/[id]/status` | `PATCH(request, { params })` |
| Delete | `DELETE` | `/api/bookings/[id]` | `DELETE(request, { params })` |

**C. Paste Sample Data (JSON or Request Data) Sent or Received:**

```json
{
  "booking": {
    "id": "bk-1731689120412",
    "booking_code": "FXM-2026-4821",
    "service_name": "Emergency Plumbing & Pipe Repair",
    "problem_title": "Kitchen sink pipe leak",
    "status": "booking_requested",
    "estimated_cost": 79
  },
  "source": "store"
}
```

**D. Attach Screenshot of Browser Inspect -> Network Tab (showing a request):**  
![FixMate Browser Network Tab](./screenshot-network-tab.png)
