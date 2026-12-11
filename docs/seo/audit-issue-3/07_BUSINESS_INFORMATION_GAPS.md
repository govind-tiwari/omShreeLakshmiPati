# 07 Business information gaps

Source of current values: live `__OSL_DATA__` in [raw/home.html](raw/home.html) (the `company`, `services`, `testimonials`, `heroSlides` rows). Each item needs an answer from the owner before it is used in content or schema.

| # | Item | Current value on site | Problem | Question for the owner |
|---|---|---|---|---|
| 1 | Testimonials | 4 sample reviews from `schema.sql` + 1 real-looking ("Lb", "Very good") | Probably not real customers | Are Vikash Kumar, Ravi Singh, Manjunath Varma, Ravindra Rai real customers who agreed to publication? If not, remove them. |
| 2 | Business names | "OSL WATERPROOFING SOLUTION & CHEMICALS"; About text: "Om Shree Lakshmipati Enterprises" | Two names | Are they the same legal business? Which name is on the GST certificate and the Google Business Profile? |
| 3 | GSTIN | `10AFDP00092A1ZB` (in the embedded data, not shown on the page) | The PAN part does not match the usual PAN pattern (5 letters, 4 digits, 1 letter) | Please check the number. Is it OK to have it in the page source? |
| 4 | Address | "Khemnichak, East Lakshmi Nagar, Ramkrishan Nagar, Patna, Bihar" | No PIN code; is it an office customers can visit? | Full address with PIN. Office or home-based? (Affects Google Business Profile type.) |
| 5 | Service areas | Hero: "Bihar, Jharkhand and Uttar Pradesh". Posts: 9 Bihar towns | No evidence | Where have you done real projects in the last 2 years? |
| 6 | Services | 11 services in hero slides | Which have real projects? | List each service with 1–2 real projects. |
| 7 | Numbers | 500+ projects, 300+ clients, 10+ years, since 2014 | Not documented | Are these numbers accurate? |
| 8 | Dealer status | Sika, Fosroc, Cico, UltraTech products | Unknown if authorised | Do you have dealer/distributor documents? |
| 9 | Warranty | Admin has a warranty field for quotes | Not published | Do you give a written warranty? Terms? |
| 10 | Prices | None | Needed for cost searches | Price ranges per sq ft with/without material? |
| 11 | Photos | 1 product photo; no project photos | Weak trust and image search | Real before/after photos with permission |
| 12 | Google Business Profile | Unknown | Key for the local pack | Does a profile exist? Who can access it? |
| 13 | Email | Gmail address | Acceptable; a domain email adds trust | Optional |
| 14 | Hours | Mon–Sat 9–7 (hard-coded in code) | Confirm | Correct? |
