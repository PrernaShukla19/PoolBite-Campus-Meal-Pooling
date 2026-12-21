# PoolBite — Campus Meal Pooling Prototype

**Team:** CraveTech  
**Challenge:** Swiggy Campus Challenge

PoolBite is a front-end demonstration of intelligent campus meal pooling. Students can choose different restaurants while the prototype groups orders that share the same campus/handover hub and delivery window.

## Features
- Responsive landing page explaining the PoolBite concept.
- Add a student order with restaurant, budget, delivery window and campus hub.
- Demo matching rule: orders are compatible when campus and delivery window match.
- Live order list, pool count and illustrative shared rider-trip indicator.
- Individual order amounts remain visible.
- Unmatched orders are shown as waiting; the prototype does not force a match.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Add sample orders using the form and observe the matching panel.

No installation, backend, API key or paid service is required.

## Demo scenario
The page starts with three hypothetical students ordering from three different restaurants for the same campus and delivery window. Add another student with the same campus and window to see the pool update. Change the campus or time window to demonstrate an unmatched order.

## Important prototype limitations
- This is a front-end simulation using sample data.
- It does not connect to Swiggy, restaurants, payment providers, maps or live rider systems.
- Rider consolidation is illustrative; real-world feasibility would require restaurant readiness data, rider capacity, route optimisation, campus access approval and operational validation.
- No real payments or orders are processed.

## Future scope
- Backend and database for persistent orders.
- Authentication for students and restaurant partners.
- Restaurant preparation-time and rider-capacity inputs.
- Route optimisation and delivery-window prediction.
- Secure individual payments and order-status updates.
- Pilot testing with campus users and operational partners.

## Tech stack
HTML · CSS · JavaScript

---
Student concept prototype by **CraveTech**. Not affiliated with or integrated into Swiggy.
