-- CMT Detailing: add scan #4 prospects + flip @new_englandperformance to EXCLUDED (Nov 18, 2026).
-- Additive only: inserts 7 new Prospect rows (scan #4, Nov 18) and updates one existing row.
-- No table or enum is created or altered; no existing row is deleted.
-- Seed source: prospect-scan-4.md §1 (Taunton Wednesday-night cruise scene).
-- @new_englandperformance: Luca's Nov 11 brand-safety call was NO (drift clips);
-- code CMT-NEP retired, do not send.

-- Seed: 7 new prospects (2 Tier B + 5 Tier C) from scan #4.
INSERT INTO "Prospect" ("id", "handle", "tier", "isProvisional", "followers", "localPctEst", "town", "category", "mentionCode", "dmDraft", "dmDraftStatus", "status", "dateAdded", "sortOrder", "notes", "createdAt", "updatedAt") VALUES
($p$prospect_29$p$, $p$@kings508exhaust$p$, $p$B$p$, false, $p$7,304$p$, $p$~90%$p$, $p$Raynham$p$, $p$Exhaust shop / show host$p$, $p$CMT-KINGS508$p$, $p$Hey — Cameron from CMT Detailing, mobile detailer in Taunton. I saw the season-opener show you ran at the shop on Broadway in Raynham back in April — all makes and models, family-friendly, and the lot was packed. A shop that puts on its own show is exactly the kind of local scene I want to be part of.

I'd like to offer you a free Exterior Detail — hand wash, wheels and tires, paint decon, protective finish (normally $100–180) — or 50% off a Full Detail if you'd rather go all-in. About 1–2 hours at your driveway, I bring my own water and power. In return: a post or reel + 2 stories tagging @cmt_detailing, within 7 days of the detail. Happy to detail a shop car or a customer car you want shown off.

Timing: I'm off for school until summer, so it'd be booked for my May 1, 2027 restart. Your followers can mention "KINGS508" when they book and I'll track it.

Up for it? — Cameron, CMT Detailing (cmtdetailing.com)$p$, $p$DRAFT$p$, 'STAGED', $p$2026-11-18 00:00:00$p$, 29, $p$Kings 508 Exhaust & Fabrication, 1776 Broadway, Raynham; hosts its own season-opener car show (Apr 26, 2026). 7,304 followers verified Nov 18 — just under the 8K A bar; upgrade to A if an in-app check shows ≥8K. Strongest Month 2 candidate.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_30$p$, $p$@stayboosted.club$p$, $p$B$p$, false, $p$6,293$p$, $p$~70%$p$, $p$Massachusetts (Taunton meets)$p$, $p$Meet host / promoter$p$, $p$CMT-STAYBOOSTED$p$, $p$Hey — Cameron from CMT Detailing, mobile detailer in Taunton. I saw your Cars at Khalil's meet in Taunton — the flyer with "no burnouts, no revving, no illegal activities" and a police detail on scene is exactly how a meet should be run, and the turnout showed it. You clearly build the scene instead of just filming it.

I'd like to offer you a free Exterior Detail — hand wash, wheels and tires, paint decon, protective finish (normally $100–180) — or 50% off a Full Detail. About 1–2 hours at your driveway, I bring my own water and power. In return: a post or reel + 2 stories tagging @cmt_detailing, within 7 days of the detail.

Timing: I'm off for school until summer, so it'd be booked for my May 1, 2027 restart. Your followers can mention "STAYBOOSTED" when they book.

Interested? — Cameron, CMT Detailing (cmtdetailing.com)$p$, $p$DRAFT$p$, 'STAGED', $p$2026-11-18 00:00:00$p$, 30, $p$Co-hosted 'Cars at Khalil's' Taunton meet (Apr 18, 2025); flyer enforced no burnouts/revving/illegal activities with a police detail. Rules-first meet promoter; brand-safe framing on the record.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_31$p$, $p$@carsandcoffeeevents$p$, $p$C$p$, false, $p$~1,900$p$, $p$~90%$p$, $p$Taunton$p$, $p$Cruise-night organizer$p$, $p$CMT-CCE$p$, NULL, NULL, 'STAGED', $p$2026-11-18 00:00:00$p$, 31, $p$Posts the weekly Wednesday cruise night at The Lafayette Pines, 18 Lakeview Ave, Taunton (4pm–dusk). Graduates to B if the code converts or the count crosses 2K.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_32$p$, $p$@street_sleepers_auto_club$p$, $p$C$p$, false, $p$160$p$, $p$~95%$p$, $p$Taunton$p$, $p$Car club$p$, $p$CMT-SLEEPERS$p$, NULL, NULL, 'STAGED', $p$2026-11-18 00:00:00$p$, 32, $p$Presented a charity car show Oct 4, 2026 at PACC, 175 School St, Taunton, benefiting Taunton East Little League; also promoted the Jay Bettencourt Memorial show.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_33$p$, $p$@founding_fathers_car_club$p$, $p$C$p$, false, $p$91$p$, $p$~95%$p$, $p$East Taunton$p$, $p$Car club$p$, $p$CMT-FOUNDING$p$, NULL, NULL, 'STAGED', $p$2026-11-18 00:00:00$p$, 33, $p$Runs the weekly Wednesday cruise night at the Star Drive-In, 205 Myricks St, East Taunton (6–9pm). 91 followers is small, but they run the exact weekly crowd CMT wants.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_34$p$, $p$@973streets$p$, $p$C$p$, false, $p$~1,200$p$, $p$~90%$p$, $p$Taunton$p$, $p$Cruise-night promoter$p$, $p$CMT-973$p$, NULL, NULL, 'STAGED', $p$2026-11-18 00:00:00$p$, 34, $p$Weekly car & bike show night, Wednesdays 4pm–dusk at The Lafayette Pines, 18 Lakeview Ave, Taunton.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$),
($p$prospect_35$p$, $p$@high_octane_motorsports_ma$p$, $p$C$p$, false, $p$12$p$, $p$~90%$p$, $p$Taunton$p$, $p$Show organizer$p$, $p$CMT-HIGHOCTANE$p$, NULL, NULL, 'STAGED', $p$2026-11-18 00:00:00$p$, 35, $p$Runs car shows at ForeKicks, Taunton. Marginal — 12 followers; code only, approach only if they grow.$p$, $p$2026-11-18 00:00:00$p$, $p$2026-11-18 00:00:00$p$);

-- Brand-safety flip (Luca, Nov 11): @new_englandperformance is NO — drift clips.
-- Code CMT-NEP retired, do not send. Seeded handle includes the @ prefix.
UPDATE "Prospect" SET status = 'EXCLUDED', "updatedAt" = '2026-11-18 00:00:00' WHERE handle = '@new_englandperformance';
