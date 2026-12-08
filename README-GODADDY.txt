WEST ATLANTA INTERNAL MEDICINE — GODADDY WEBSITE PACKAGE

CONTENTS
- index.html: complete responsive homepage
- styles.css: layout, colors, typography and responsive styles
- script.js: mobile navigation and current copyright year
- assets/: supplied doctor portrait and cropped practice logo

UPLOAD TO GODADDY (cPanel hosting)
1. Sign in to GoDaddy and open your Web Hosting dashboard.
2. Choose Manage, then open cPanel Admin.
3. Open File Manager and enter the public_html folder for the domain.
4. Back up or download any existing website files before replacing them.
5. Upload the ZIP package, select it, and choose Extract.
6. If the extracted files are inside a nested folder, move index.html, styles.css,
   script.js and the assets folder directly into public_html.
7. Visit your domain and check the page on desktop and mobile.
8. Enable/confirm the domain's SSL certificate so the site loads using HTTPS.

IMPORTANT BEFORE GOING LIVE
- The address supplied did not include a ZIP code; confirm the full postal address.
- Confirm the listed office hours, phone, fax and email.
- Confirm the practice's exact service list and whether the map pin is correct.
- The site uses click-to-call and email links. It does not collect patient information
  or provide online appointment booking.
- The LinkedIn profile opens in a new tab.
- The map is embedded from Google Maps and requires an internet connection.
- Google Fonts are loaded online; system fonts are used if unavailable.

PRIVACY / HEALTHCARE NOTE
This is a static informational website. Do not add patient forms, medical history,
appointment details, or other protected health information without an appropriately
secured, compliant service and the practice's review.


EMR BOOKING LINK — CONNECT LATER
The website now has "Book an appointment" links in the navigation, hero,
contact section and closing section. They are placeholders for now.

When the EMR vendor gives you the patient booking URL:
1. Open script.js.
2. Find: const BOOKING_URL = "";
3. Paste the booking URL between the quotation marks, for example:
   const BOOKING_URL = "https://your-emr-provider.example/booking";
4. Save and upload the updated script.js to public_html.
All booking buttons will then open the EMR booking page in a new tab.
The current placeholder displays a phone fallback and does not collect patient data.


FINAL VISUAL POLISH
- The logo now uses a transparent PNG background so it blends into the white
  navigation header rather than appearing as a separate rectangular panel.
- The embedded Google Map no longer has a desaturation filter and has a
  slightly taller display area for easier viewing.


LATEST UPDATE — SLOGAN, CREDENTIALS, LOCAL SEO, PRIVACY & EMERGENCY NOTICE
- Homepage hero headline now uses: "The Neighborhood Doctor Who Cares!"
- Added an expanded physician credentials presentation. FACP is expanded as
  Fellow of the American College of Physicians. CPC is shown exactly as supplied;
  its expansion and meaning should be confirmed by the practice before adding detail.
- Added MedicalClinic JSON-LD structured data with the supplied business name,
  address, phone, email, opening hours, founding year and physician profile.
- Added privacy.html and a footer link to the Website Privacy Policy.
- Added an emergency notice directing emergencies to 911.
- Added robots.txt.

IMPORTANT ITEMS TO CONFIRM BEFORE PUBLICATION
1. Confirm the full postal address, including ZIP code. It was not included in
   the source information, so it has intentionally not been guessed in the schema.
2. Add the actual public website URL to the structured data (the "url" property)
   once the final domain is known. Add a canonical URL and sitemap.xml at that time.
3. Have the practice owner/privacy officer or healthcare counsel review privacy.html.
   It is a website privacy-policy draft, not a substitute for the practice's HIPAA
   Notice of Privacy Practices. Confirm actual hosting logs, third-party embeds,
   retention and privacy practices before approving it.
4. Verify the office address, hours, phone and services against the live Google
   Business Profile. Keep the website and Google Business Profile information
   consistent.
5. Do not add ratings, patient testimonials, board certifications, medical school,
   license numbers or expanded CPC credentials unless the practice verifies them.

GOOGLE LOCAL SEO NEXT STEPS AFTER THE SITE IS LIVE
- Verify/claim the Google Business Profile for the practice.
- Use the exact public-facing business name and correct primary category.
- Confirm the complete address, phone, website URL and opening hours.
- Add current exterior/interior/doctor photos with appropriate permissions.
- Ask real patients for honest reviews using Google's review process; do not offer
  incentives or publish fabricated reviews.
- Create a Google Search Console property, verify the domain, submit the sitemap,
  and inspect the homepage URL.
- Run the live homepage through Google's Rich Results Test and URL Inspection.
