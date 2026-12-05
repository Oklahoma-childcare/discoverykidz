# Unverified Items & Source Audit

**Provider:** Dizcovery Kidz Club House #3  
**Location:** 880 N Plainsman, Marlow, OK 73055  
**License:** K830057690  
**Audit date:** December 5, 2026  
**Scope:** Public-info website fact checking; not a provider inspection or independent guarantee of care quality.

## 1. Identity anchors

| Field | Master spreadsheet (row 133) | External verification | Decision |
|---|---|---|---|
| Name | DIZCOVERY KIDZ CLUB HOUSE #3 | Oklahoma Human Services uses exact same spelling and `#3` | Published as **Dizcovery**, never changed to generic **Discovery Kids** |
| License | K830057690 | State provider page confirms | Included |
| Address | 880 N PLAINSMAN, MARLOW, OK 73055 | State lists 880 N Plainsman, Marlow, OK 73055 | Included |
| Phone | (580) 340-6119 | State matches | Included |
| Email | hazelcox40@yahoo.com | State matches | Included |
| Director | Sarah Wilkerson | State provider page matches | Not emphasized in public pages |
| State level | 4 stars | State lists 4-star level; independent directory corroborates | Kept in audit, not featured as a promise of outcomes |

Primary source: Oklahoma Human Services Child Care Locator, https://ccl.dhs.ok.gov/providers/K830057690 (retrieved December 5, 2026).  
Master source: Google Sheet **Oklahoma Childcare - Final**, tab **Oklahoma Childcare WIP**, row 133 (license K830057690).

## 2. Current hours discrepancy — confirm with center

- **State provider page:** Monday–Friday, **6:00 AM–6:00 PM**; Saturday and Sunday closed.
- **ChildcareCenter.us directory:** Monday–Friday, **5:30 AM–6:00 PM**.
- **Website choice:** publish the state record's **6:00 AM–6:00 PM** with a note advising families to call and confirm current schedules.
- External directory source: https://childcarecenter.us/provider_detail/dizcovery-kidz-club-house-3-marlow-ok (page indexed and checked December 5, 2026).

## 3. Age-group verification

The state listing accepts:
- Infants: 0–11 months
- Toddlers: 12–23 months
- Preschool: 24–48 months (2–4 years)
- School-age: 5 years and older

The four groups appear on the public site. **Actual availability, group eligibility, childcare schedules, curriculum, and enrollment requirements have not been independently confirmed** and are not asserted.

## 4. Social accounts

- **Master spreadsheet Facebook URL:** https://www.facebook.com/p/Dizcovery-Kidz-Club-House-3-100086536513313/
- The URL's title matches the center's distinctive name and location number, so it was included on the public site's footer with a real Facebook SVG icon (fixed 20×20 pixels).
- **Unverified:** Direct Facebook access was blocked by the research environment. Ownership, administrator access, active status, and current business association could not be independently authenticated. **Confirm with the center before official launch.**
- **Instagram:** No provider-matched verified Instagram URL was supplied or established, so none is included.
- A similarly named provider in **Duncan** has other licensing records; those social identities must not be substituted for the Marlow `#3` provider.

## 5. Licensing history and notable findings — do not omit during review

Oklahoma Human Services public listing reports:
- **January 6, 2025 — permit visit:** recorded a **serious** finding that children's-area temperatures were below 65°F.
- **March 4, 2025 — complaint investigation:** cited unavailable hot water in two classrooms and unavailable vehicle insurance documentation in a van.
- **January 7 and January 13, 2025 — follow-up and STARS visits:** no non-compliances shown in the accessible state listing.
- A secondary directory indicates no non-compliances at several later monitoring visits, including **July 28, 2026**; because those more recent entries were not visible in the retrieved official record, **do not treat them as a conclusive determination that all earlier issues are resolved**.

Official details: https://ccl.dhs.ok.gov/providers/K830057690  
Secondary directory: https://childcarecenter.us/provider_detail/dizcovery-kidz-club-house-3-marlow-ok  
Secondary state-data index: https://checkedcare.com/ok/childcare/marlow/

**Action:** Check the live state portal and any follow-up reports; ask the provider for clarification where necessary before publishing or stating safety claims. The public site links directly to the official state record.

## 6. Design and fact limitations

| Item | Status | Public site approach |
|---|---|---|
| Authorized logo | Not provided | Original custom *concept* at `assets/logo.svg`; do not portray as officially approved |
| Photos of the real center | Not supplied or confirmed | Original locally bundled illustration only, labeled illustrative |
| Tuition/fees | Not verified | Contact center |
| Current enrollment openings | Not verified | Contact center |
| Tours/visit policy | Not verified | Contact center |
| Specific curriculum and staff qualifications | Not verified | No marketing assertions |
| Licensed capacity | State has a figure | Deliberately **excluded from every public website page** per project requirements |
| Star level/current status | State lists 4 stars | Verified in research, but not positioned as a current quality guarantee |
| Google/SEO indexing | No live domain supplied | On-page titles, descriptions, schema included; live sitemap/canonical and domain verification should be completed after deployment |

## 7. Deployment and test notes

- Static source: `index.html`, `programs/`, `about/`, `faq/`, `contact/`, `site.css`, `site.js`, `assets/`.
- `npm run build` produces `dist/`; `vercel.json` sets `outputDirectory` to `dist`.
- `npm run dev` binds to all interfaces to show Local and Network URLs.
- Browser preview tool rejected localhost HTTP access. Responsive QA was conducted by rendering the same HTML/CSS/JS with embedded local SVG assets.
- This archive has not been deployed to a live domain; test production deployment before launch.
