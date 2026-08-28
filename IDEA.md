# Where this came from

Catalogue entry [#254](https://forum.sproutos.me) in r/ideabank, ranked
**92 of 100** by `ops/rank/rank100.py` with score 3
(signals: compulsion; source: consumer-appstore).

> #254 — Professional-body reference and exam apps: the AMTA publishes both, at 4.89/2,332 and 4.87/8,931

## Product
From the US App Store, "massage therapy" today:
| App | Rating / ratings | Publisher |
|---|---|---|
| **AMTA Exam Prep** | **4.87 / 8,931** | **Pocket Prep**, for the trade body |
| **AMTA Massage Anatomy Guide** | **4.89 / 2,332** | **American Massage Therapy Association** |
| Zeel In-Home Massage | 4.83 / 10,763 | marketplace |
| **MBLEx Practice Tests 2026** | **4.90 / 1,443** | independent |
| Soothe: Wellness On Demand | 4.68 / 13,581 | marketplace |
| Bigtoe: Massage On Demand | 4.72 / 2,248 | marketplace |
| BodyFlow: Massage Therapy (practice software) | 4.27 / 15 | practice management |

And from the chiropractic search: **Chiro Board Review 4.14/641**, **Chiropractic Boards 2 (Pro Exam Prep) 4.71/48**.

## Why it works
**The professional association publishes two apps — a reference guide and an exam preparation app — and both rate above 4.85.** The practice-management app in the same trade has fifteen ratings.
> A trade body has the one asset a software company cannot buy: **the list of everyone in the profession, and the authority to say what is correct.** Pocket Prep's model is to build the engine and license it to the association, which supplies the content and the distribution.
That is a partnership shape available to a small builder immediately, and it appears nowhere else in this catalogue: **you do not need to acquire the audience if you build for the organisation that already has it.**
Note also the failure case in the same dataset: #240's Boy Scouts apps at 2.02, and #238's National Pest Management Association field guide at **3.67 / 6**. Associations that build software themselves do it badly. **Associations that partner with a specialist get 4.87.**

## Market
Every professional association, trade body, royal college and licensing board — thousands of them, each with a membership, a code of practice, a compulsory exam and a CPD requirement.

## Niche
- **Approach the association, not the market.** Offer the engine; they supply questions, branding and the mailing list. Revenue share
- **CPD logging and revalidation**, which almost every association requires and almost none tools properly — and which is #246's logbook shape
- **The code of practice, searchable** — #216 and #204 both found that the rules-in-your-pocket app rates as well as the exam app and sells to the same person
- **Small associations** with a few thousand members, too small for Pocket Prep to court and large enough to matter

## Why we might not win
Associations are committee-run and slow, and Pocket Prep has the reference customers. **But there are thousands of associations and Pocket Prep serves a fraction**, and the 4.90-rated independent MBLEx app proves you can also just compete with the official one and win on quality.

---

**This is storefront evidence, not verified pain.** Learnings Part IV checked five
catalogue entries against what users actually say in their own forums; four failed.
Before writing product code here, do that check: search the trade's own forum in
their vocabulary, and quote a real complaint. If you cannot find one, kill this repo.
