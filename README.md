# CareConnect RO

Practical home elder care matching & booking platform for Romania.

**Problem:** Romania has ~3.9 million people 65+. Formal long-term care workers are extremely scarce (~1 per 100 seniors vs OECD ~5). Residential capacity is tiny. Diaspora families and urban dual-income households struggle to find reliable, bookable help for shopping, medication, companionship, light household support, and medical accompaniment.

**Solution:** Simple platform that matches families with verified local caregivers. Booking, scheduling, reviews, family dashboard. Start city-by-city.

## Market
- Strongest demand: Bucharest, Cluj, Timișoara, Iași + families abroad who need local support.
- Willingness to pay is high for trust and reliability.
- Competition is fragmented (Facebook groups, agencies, informal networks).

## Profit model
- 18-25% commission on completed bookings.
- Optional monthly subscription for caregivers (€15-30) for priority listing and more leads.
- Premium family plans (priority matching, more hours).
- Low overhead. Break-even with relatively few active bookings.

## Action plan to start (practical, 30-90 days)
1. **Validate (week 1-2):** Talk to 20-30 families (local + diaspora via Facebook groups) and 10 caregivers. Confirm pain points and pricing.
2. **Legal:** Open SRL (1% micro tax if under thresholds). CAEN for personal care / matching services. Check any local authorization for care services.
3. **Supply first:** Recruit 15-30 caregivers in one city (Bucharest or Cluj). Verify ID + basic references. Pay them fairly.
4. **Launch MVP:** Use this repo (deploy on Vercel). Add real Supabase backend in 1-2 weeks if needed.
5. **Demand:** Facebook groups for Romanians abroad, local senior communities, partnerships with pharmacies/clinics, simple Google Ads.
6. **Operations:** Start with manual matching if needed, then automate. Focus on reliability over volume.
7. **Scale:** Add second city once first city has consistent bookings and positive reviews.

## Tech
- Next.js 14+ App Router
- Tailwind CSS
- Clean component structure
- Mock data (easy to replace with Supabase / Postgres)
- Ready for Vercel deploy

## Deploy
```bash
npm install
npm run dev
# Deploy to Vercel: connect repo, zero config
```

Keep it simple. Solve the real problem of trust + availability. 

License: MIT
