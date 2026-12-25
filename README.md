# vantachile: project documentation

vantachile is a website for a vehicle detailing business. Its subject is the care, correction and protection of vehicle surfaces, with related services for interiors, fleets, marine vehicles, aircraft, building windows and solar panels. The project is designed as a public information website rather than a customer portal. Its job is to explain the work, organise the service information and give a visitor a direct way to contact the business.

The published version is intended to be hosted through GitHub Pages. This hosting choice shaped several technical decisions. GitHub Pages serves static files, so the public website does not need a continuously running application server. A build process prepares the pages and assets, and the hosting service makes those files available to visitors. This keeps the deployment model relatively straightforward and avoids the cost and maintenance of a separate server for a site whose main purpose is to present information.

The codebase began as an existing detailing website built with Next.js. The work described here is therefore an adaptation and restructuring of a base project, not a claim that every line was written from an empty directory. The aim was to turn that starting point into a consistent vantachile website, remove parts that did not fit the intended static deployment and make the content easier to maintain.


## Purpose and the problem being solved

A person looking for detailing services may arrive with only a general idea of what they need. They might know that the paint looks dull, that the interior needs attention or that they have heard about ceramic coating. They may not know which service addresses the problem, what the process involves or what information a business needs before it can discuss a job. If every enquiry begins with the same basic explanations, the business has to repeat those explanations one message at a time.

The website gives those explanations a stable home. A visitor can read about the available services, understand the broad process, review the gallery and consult common questions. The contact action is then available when the visitor is ready to ask about a specific vehicle or service. The website does not try to replace a real conversation or promise that every job can be priced from a generic form. It provides enough context to make that conversation more informed.

This is also why the project is structured around practical pages rather than a long stream of promotional text. The home page introduces the business. The service pages explain individual categories of work. The process page describes the stages of a job. The gallery gives the visitor a visual reference. The FAQ covers recurring questions. The quote and contact pages point to the same direct contact destination. Each page has a recognisable purpose, so visitors do not need to guess where information belongs.

A website for a service business should also be easy to share. A single link can be placed in a profile, sent to a prospective customer or included in a message. It is more useful than repeatedly sending separate paragraphs, photos and explanations. The project therefore puts the contact path close to the information that may lead a visitor to enquire.


## Why the project uses a simple publishing model

The hosting requirement was an important part of the design. A website can be built with many moving parts, but every moving part creates another responsibility. A database needs backups and access control. A server-side application needs a hosting environment, configuration and monitoring. An admin panel needs authentication and a way to maintain user permissions. Those capabilities are valuable when a product needs them, but they are not automatically useful for a public brochure-style website.

For this project, the core content is relatively stable and does not require visitors to sign in or submit data into a database. A static output is therefore a reasonable fit. The source project can still use a modern component-based framework during development. The important distinction is that the final public output is prepared ahead of time and served as files.

GitHub Pages was selected because it can publish a site from a repository through GitHub Actions. This makes the repository the central place for source code, content changes and deployment history. A change can be reviewed, committed and pushed. The workflow then builds and publishes the site. There is no need to manually copy a folder to a separate server after every update.

This approach also keeps the project approachable for future maintenance. A developer can inspect the repository to understand the site, edit the relevant content file and follow the deployment run. The hosting setup does not require a separate application control panel or a custom server process. The trade-off is clear: features that need live server execution or persistent data are outside the current version.


## How the adaptation began

The initial codebase was an existing Next.js detailing website. The first task was to understand what belonged to the website's visible identity and what belonged to its underlying implementation. These are different layers. Brand names, page descriptions, contact details and image assets affect what visitors see. Build settings, server actions and database-related modules affect how the application runs. Changing only the visible logo would leave the project internally inconsistent, while changing only the build configuration would not create a coherent business identity.

The adaptation therefore covered both layers. The previous brand was replaced with vantachile in the header, loading screen, browser title information, page copy and project settings. Assets that still contained another business name, phone number or logo were removed from the relevant presentation. This is important because a mixed identity can make a site look unfinished and can send enquiries to the wrong destination.

The work also involved checking the role of each feature against the actual publishing target. A feature that depends on a server is not automatically compatible with a static host. The original project included an admin interface, server actions and database-related parts. These were not needed for the public information site and were removed from the published experience. This was not simply a matter of reducing the number of files. It was a decision to keep the implementation aligned with the way the website would be hosted and used.

The result is a narrower product with a clearer purpose. It is not an all-purpose business management system. It is a public-facing site that presents services and directs visitors to a contact channel.


## Brand identity and consistency

The name vantachile needs to appear consistently wherever the site identifies itself. Visitors encounter a brand in more places than the main heading. It may appear in the browser tab, loading screen, navigation, footer, page metadata, contact buttons and shared link previews. If those places disagree, the website can appear to be assembled from unrelated pieces.

The shared identity settings are located in `src/content/seed/identity.ts`. Keeping common identity information in one content module reduces the chance that a routine update will require editing many unrelated components. The exact structure of that file should be checked before changing it, but its documented role includes the site's name, navigation, footer and colour settings.

The old assets required particular attention. A photograph can look appropriate while still containing a visible watermark, logo or contact number from a different business. Reusing such an image without checking it would undermine the new identity. The project documentation records that old brochure images carrying another identity were removed and replaced with ordinary photos where needed. The sample photos that remain are identified as sample material rather than being presented as evidence of work completed by vantachile.

Brand consistency is not only a visual concern. It also affects trust. A visitor should be able to identify who operates the site and where an enquiry will go. For that reason, the Telegram contact destination is treated as a shared project detail rather than a decorative link that can be changed in only one place.


## Contact flow and visitor journey

The contact path was deliberately simplified. The original experience contained multiple contact methods and request forms. The adapted site uses Telegram as the main destination for enquiries. The contact page and quote page each present a clear action, and a contact action remains available in the interface so visitors do not have to return to the top of the page to find it.

The project uses the Telegram address `https://t.me/vantachile`. The source documentation identifies `src/lib/links.ts` and the relevant button components as places to inspect when updating that destination. A safe update should search the repository for the old address and check all matches. Changing only one button could leave another page pointing to the previous account.

This choice reflects the expected conversation. A detailing enquiry often needs context that a generic form may not capture well. The customer may need to describe the vehicle, explain the condition of a surface, ask whether a service is suitable or provide photographs. A direct message allows those details to be discussed without creating a form that collects information the site cannot process itself.

The trade-off is that Telegram becomes the main enquiry route. A visitor who does not use Telegram may prefer another contact method. The current project intentionally prioritises one clear channel rather than presenting a list of alternatives. If the business later needs a phone number, email address or booking system, that should be a deliberate product decision with the correct details and an appropriate user flow.


## Content structure and service information

The content is separated from the layout. This is one of the most useful maintenance decisions in the project. Page copy changes more frequently than the overall component structure. Service descriptions may need to be shortened, corrected or expanded. Frequently asked questions may change as the business learns what customers ask. Gallery captions may change when new examples are added. Keeping those items in content modules means that many editorial updates can be made without rewriting the page components.

The home page content is stored in `src/content/seed/home.ts`. General page text is in `src/content/seed/pages.ts`. Frequently asked questions are in `src/content/seed/faqs.ts`, and gallery captions and image pair information are in `src/content/seed/collections.ts`. Service descriptions are stored in separate files under `src/content/seed/`.

The documented service categories are automotive detailing, ceramic coating, paint correction, interior detailing, maintenance plans, aircraft detailing, solar panel ceramic coating, marine detailing, building window coating and fleet services. The separate service files make it possible to work on one category without searching through a single large block of unrelated text.

This list describes the content structure present in the project documentation. It should not be interpreted as a guarantee that every category is currently offered in every location or under every business arrangement. Before publishing final commercial information, the business should confirm which services are actually available and update the relevant pages. A website should describe the real offer, not preserve a service merely because it existed in a starter template.


## The page architecture

The home page is the entry point. It introduces the subject, presents the main service directions and gives visitors a way to explore further. It should help a first-time visitor understand the business without requiring them to know the terminology in advance. The home page is not intended to contain every detail. Its role is to orient the visitor and guide them to the relevant section.

The services area provides a more focused explanation. Each service has its own route, which gives the content enough space to explain what the category means and what a customer might want to ask. The documented routes include `/services/automotive-detailing`, `/services/ceramic-coating`, `/services/paint-correction`, `/services/interior-detailing`, `/services/maintenance-plans`, `/services/aircraft-detailing`, `/services/solar-panel-ceramic-coating`, `/services/marine-detailing`, `/services/building-window-coating` and `/services/fleet-services`.

The process page provides a sequence that helps visitors understand how a job moves from inspection to handover. The exact procedure can vary by service and vehicle, so the page should be treated as an overview rather than a substitute for an inspection or a confirmed work plan.

The gallery groups visual examples by type of work. This helps visitors find examples that are relevant to their own interests. The gallery data is separated into a content file, while the images themselves are kept under `public/work/`. The documentation recommends organising those assets by vehicle or subject.

The about page gives space to explain the approach to surface care and protection. The FAQ answers common questions that do not need to be repeated in every service description. The quote and contact pages reduce the distance between reading information and starting a conversation. Together, these pages create a basic but understandable visitor journey.


## Visual design and colour

The website uses a dark visual direction. This suits a subject where paint, gloss, reflections, water and surface condition are important visual details. A dark background can help bright reflections and vehicle imagery stand out, provided that the text remains readable and the contrast is checked across devices.

Two accent colours are documented: cyan `#02c9e6` and blue `#1b6bff`. They provide a consistent visual language for interactive details and emphasis. Using a small colour system is more manageable than assigning a new colour to every section. It also makes later changes easier because the key values can be updated in the shared identity settings.

The design needs to work on more than a desktop monitor. Visitors may open the site from a phone after receiving a Telegram link or seeing a profile. The layout therefore includes mobile presentation as well as desktop sections. A responsive design is not just a smaller desktop page. Text lengths, image proportions, spacing and touch targets need to remain usable on narrow screens.

The project also includes a loading screen and transitions. These elements give the interface a more finished feel, but they should not delay access to the actual information. A visual effect is useful only when it supports the content and does not make navigation harder.


## Motion and interaction

Motion is used to reinforce the subject of detailing. The documented interface includes soft transitions between pages, blocks that appear as the visitor scrolls, water-bead effects, a before-and-after comparison slider and drawings that explain how a coating sits on paint and glass. These effects make sense in a website about surface treatment because they help communicate change, reflection and protective layers.

The before-and-after slider is particularly relevant to the subject. It lets a visitor compare two images in one viewing area rather than relying on separate images that may be difficult to compare. The value of the comparison depends on the source images. They should show the same area from a similar position and under reasonably similar lighting. Otherwise, the difference may be caused by camera angle or exposure rather than the work being demonstrated.

Animation should remain optional in practice. Some visitors prefer reduced motion, and some devices may have limited performance or battery capacity. The project documentation states that the site takes the reduced-motion preference into account. That is an important accessibility detail. It means animation is not treated as more important than a visitor's system preference.

Every animation should have a reason to exist. A loading screen should not become a barrier. Scroll effects should not hide information. A slider should remain usable with touch and pointer input. Explanatory drawings should still make sense when motion is reduced. These are the kinds of checks that keep a visual site functional rather than turning it into a collection of effects.


## Technology choices

Next.js 16 provides the application structure and static export workflow documented for the project. It allows the source code to be organised into routes and reusable components while still producing files suitable for static hosting. The use of Next.js during development does not mean the published site requires a permanent Next.js server. The build output and deployment configuration determine how the final site is served.

React 19 is used for interface parts. Component-based development makes repeated elements easier to maintain. A header, footer, gallery item, comparison slider or animation can be developed as a component and used where needed. A shared component also helps maintain consistent behaviour across pages.

TypeScript 5 is used for typed code and content. Types can make the shape of page data clearer and help catch mismatches during development. For example, a service content object can be expected to contain particular fields. This does not eliminate all bugs, but it makes some classes of mistakes easier to detect before publishing.

Tailwind CSS 4 is used for styling. Utility-based styling can keep layout decisions close to the component that uses them. It can also make responsive rules easier to inspect when the project follows a consistent convention. The important part is consistency: repeated spacing, colours and responsive behaviour should follow the project's design choices.

Motion is used for animation. The project also uses GitHub Actions for building and publishing. The documented workflow includes a screenshot automation step. Each technology has a defined role, which keeps the stack understandable instead of adding dependencies without a clear purpose.


## Repository layout and source files

The source tree separates routes, components, content, utilities, public assets, documentation, scripts and deployment configuration. This division makes it easier to find the part of the project that needs to change.

`src/app/` contains the pages and application layout. When a route needs to be added or the overall page structure needs to change, this is one of the first places to inspect. `src/components/` contains reusable interface elements such as the header, footer, gallery, sliders and animation components. A visual element used in multiple places should generally be maintained in its shared component rather than copied into several page files.

`src/content/` contains the written content and lists. The seed directory includes the identity settings, home page content, general pages, FAQs, gallery collections and individual service descriptions. `src/lib/` contains small helpers, including the contact link configuration.

`public/work/` stores work images, with the documented convention of using a folder for each car or subject. `docs/` contains documentation visuals and generated previews. The `scripts/` directory contains browser screenshot automation. `.github/` contains the workflow configuration used by GitHub Actions.

The most frequently edited files are likely to be the content modules, because they hold the business wording and service descriptions. Layout and component files are more appropriate when the structure or behaviour needs to change. Keeping that distinction in mind helps prevent a simple text update from turning into an unnecessary code refactor.


## How to update the website safely

A content update should begin by identifying the page or service that needs to change. If the change concerns the business name, navigation, footer or colours, inspect `src/content/seed/identity.ts`. For the home page, inspect `src/content/seed/home.ts`. For general page copy, inspect `src/content/seed/pages.ts`. For questions and answers, use `src/content/seed/faqs.ts`. For gallery captions and comparison pairs, inspect `src/content/seed/collections.ts`.

Service descriptions are split into individual files. This means an update to ceramic coating should be made in the ceramic service content file rather than in an unrelated component. The same approach applies to automotive detailing, paint correction, interior detailing and the other documented service categories.

When changing a contact link, search for `t.me/vantachile`. Update all relevant occurrences and then test the contact buttons on more than one page. It is easy to update the main navigation while leaving the quote page or a floating contact action unchanged.

When replacing an image, check the reference in the gallery content and the actual filename under `public/work/`. The file name, extension and path must match. The project notes recommend WebP for new image assets. Before-and-after images should be taken from a similar position. The new images should also be authorised for use and should not contain a third-party logo or contact detail that could confuse visitors.

Before publishing a change, run the project locally and inspect the pages that were affected. A change to shared identity data may affect several routes. A change to a service description may affect only one service page, but the navigation and internal links should still be checked. A small manual review can prevent a simple content edit from becoming a broken deployment.


## Local development

The documented local environment requires Node.js 22. After cloning the repository, install the project dependencies with `npm install`. Start the development server with `npm run dev`, then open `http://localhost:3000` in a browser.

The local development server is useful because it allows changes to be checked before they are pushed to the public site. It is a place to inspect page layout, responsive behaviour, navigation, image paths and interactive elements. The browser should be tested at desktop and phone-sized widths because a page can look correct on one screen and still have spacing or overflow problems on another.

If dependency installation fails, check the Node.js version first. The project documentation specifies Node.js 22. Also check that the command is being run from the repository root, where the package configuration is located. If the development server does not start, read the first meaningful error in the terminal rather than repeatedly restarting without understanding the cause.

Local development does not publish the website. It runs a local copy for inspection. Publishing happens through the GitHub Actions workflow after the source is pushed to the configured branch.


## Publishing with GitHub Pages

The deployment process uses GitHub Actions. The repository should contain the project files, including the hidden `.github` directory, because the workflow configuration lives there. The documented branch is `main`. In the repository settings, open Pages and set the source to GitHub Actions. Then open the Actions tab and wait for the deployment workflow to finish.

The workflow builds the site and publishes the generated output. The published address is shown in the deployment run. The `siteUrl` setting in `src/content/seed/identity.ts` should match that address. If the value is wrong, canonical links and link previews may point to an incorrect location even if the page itself loads.

The repository is the source of truth for the deployment. A normal update is made in the project files, checked locally where possible, committed and pushed. GitHub Actions then performs the configured build and deployment. If the workflow is changed, the branch and Pages settings should be checked together. A workflow configured for one branch will not necessarily run as expected if the project is pushed to another branch.

A successful deployment should be verified by opening the published address, checking the home page and visiting several internal routes. The fact that a workflow has completed is useful, but a browser check confirms that the site is accessible and that the expected pages have been published.


## Automated screenshots and documentation

The project includes a screenshot script at `scripts/screens.cjs`. The documented workflow opens selected pages in a browser, scrolls through them and saves short recordings or previews under `docs/`. This is intended to keep the visual documentation close to the current published site.

The screenshot job runs after deployment. That order matters because the browser should capture the deployed version rather than a build that has not yet been published. The documentation notes that screenshots may not appear until the first successful publish. If the job is not needed, the screenshots job can be removed from `.github/workflows/deploy-pages.yml`.

Automated screenshots are useful as a record of how the site looks at a particular point in development. They can make it easier to notice an unexpected layout change after a content or styling update. They do not replace testing. A screenshot cannot confirm that every link works, that a contact button opens the correct destination or that a slider responds correctly to touch input. Those behaviours still need to be checked directly.


## Quality checks and common problems

A failed deployment should be investigated from the first failing step in the Actions log. Later errors may be consequences of the first failure, so starting at the top of the failed section is usually more useful than looking only at the final message. The exact cause depends on the workflow run and should be read from the actual log rather than guessed.

If the public page returns 404, check that GitHub Pages is configured to use GitHub Actions and that the deployment workflow completed. Also confirm that the repository is publishing the expected branch and that the site URL is correct for the repository's Pages address.

If a screenshot job produces empty or missing previews, check whether the first deployment has completed. The screenshot automation is intended to run after publishing. Refreshing the documentation after the final job has completed may be necessary.

If a new photo does not appear, compare the filename and extension carefully. The project documentation specifically calls out matching the file name, including `.webp`. Also inspect the content reference to make sure the path points to the location where the image was uploaded. A correct image stored in the wrong folder will not appear.

If a page looks different on mobile, inspect the layout at a narrow viewport and check whether long headings, tables, images or buttons exceed the available width. A desktop-only review is not enough for a site that visitors may open from a phone.


## Content accuracy and responsible presentation

A business website should distinguish between confirmed information and sample material. This project originally included content that did not belong to the new business identity, including customer reviews, journal articles, prices and a price calculator. Those elements were removed because they described another business's customers or numbers. Keeping them would create an impression that the information had been verified for vantachile when it had not.

The same standard applies to images. The project notes that the photographs currently included with the base project are sample material and are not pictures of the business's own jobs. They can help during layout development, but they should not be described as a portfolio of completed work. Replacing them with authorised, genuine examples is one of the next steps recorded for the project.

Reviews should be added only when they are genuine and the people who wrote them have given permission for publication. Prices should be added only after they have been confirmed. A calculator should not be presented as accurate unless its rules and assumptions are known and maintained. This approach may leave some sections less promotional, but it is more reliable for visitors and for the business.

Service descriptions should also be reviewed against the actual services offered. The presence of a service page in the codebase does not prove that the business currently accepts that type of work. The site should be edited to reflect the real business rather than treating every inherited page as a confirmed offer.


## Accessibility and usability

A visually rich website still needs to be usable by people with different devices and preferences. Text should remain readable against the dark background. Interactive controls should be recognisable as controls. Buttons should have clear labels and enough space to be used on a touch screen. Navigation should remain understandable when the viewport becomes narrow.

The reduced-motion behaviour is one documented accessibility measure. Motion can make a page feel responsive, but not every visitor wants animated transitions or scroll effects. Respecting the system preference gives visitors more control over the experience.

Images should have meaningful alternative text when they communicate information. Decorative imagery should not create unnecessary noise for assistive technology. Before-and-after comparisons should have labels that explain what is being compared. A visitor should not have to infer the purpose of an interactive element from appearance alone.

The project documentation describes a mobile layout and reduced-motion support. Further accessibility checks should include keyboard navigation, visible focus states, contrast review, heading order and testing with assistive technology. These checks should be performed on the actual implementation before making a broad accessibility claim.


## Performance and asset handling

A detailing website depends on imagery, but large images can make pages slow, particularly on mobile connections. The project keeps work images under `public/work/` and recommends WebP for replacement images. A compressed image can reduce transfer size while preserving enough visual detail for a gallery. The appropriate dimensions depend on where the image appears. A small thumbnail does not need the same source dimensions as a full-width gallery image.

Image optimisation should preserve the evidence shown by the photograph. Excessive compression can remove fine surface detail, while aggressive sharpening or colour changes can make a finish appear different from reality. For before-and-after material, consistent capture conditions are more important than dramatic editing. The visitor should be able to compare the actual work rather than a difference introduced by processing.

Animations also have a performance cost. A page with many effects may place more work on the browser, especially on older phones. The existing use of reduced-motion preferences is helpful, but the actual page should still be tested on a range of devices. Visual effects should be limited to those that support the message.


## What the current version does not include

The current project is a static information and contact website. It does not provide customer accounts, a database-backed booking system, an online payment flow or a live quote calculator. It also does not include a backend admin panel in the published experience. These are deliberate boundaries of the current deployment, not features that should be assumed to exist.

A static website can still be useful without those systems. It can explain the services, show a gallery, answer questions and connect visitors to a human contact. For a business where each job may need a discussion or inspection, that can be a sensible first version.

If the business later needs online booking, the requirements should be written down before choosing an implementation. The project would need to define available appointment slots, time zones, service duration, cancellation rules, customer details, confirmation messages and who is responsible for maintaining the schedule. A database and backend may then be justified. Adding those systems only because they are common on other websites would increase complexity without proving that customers need them.

The same applies to an online quote calculator. A reliable calculator needs confirmed pricing rules and clear assumptions. If the cost depends on vehicle size, paint condition, selected treatment or inspection results, the calculation must reflect those factors and explain its limits. Until those rules are known, a direct enquiry is more honest than a calculator that suggests false precision.


## Future improvements

The first planned improvement is to replace sample images with genuine photographs of completed work. The images should be approved for publication and organised by vehicle or subject. Before-and-after pairs should use comparable camera positions and lighting so visitors can understand the result.

The second improvement is to review the service list. Only services that are actually offered should remain visible. If a service is not available, its page should be removed, rewritten or clearly marked as unavailable rather than left as an accidental promise.

The third improvement is to publish prices only when they are confirmed. A price list can help customers decide whether to enquire, but inaccurate prices create confusion and extra work. The business should decide whether it wants fixed prices, starting prices or estimates after inspection, then make the wording consistent across the site.

The fourth improvement is to add genuine customer feedback with permission. A review should be attributable only to the extent the customer has agreed, and the wording should not be changed in a way that alters its meaning. If reviews are not available, the site can remain useful without them.

Other possible improvements include refining the FAQ from real customer questions, checking page metadata, reviewing internal links and performing a structured accessibility and performance audit. Each change should have a clear reason and should be tested before deployment.


## Project decisions in summary

The project follows a few consistent principles. It uses a single business identity so the visitor does not encounter remnants of the previous site. It uses one main contact route so the next step is obvious. It removes backend-dependent features that do not fit static hosting. It keeps content separate from layout so wording can be maintained without unnecessary component changes. It avoids unsupported prices, reviews and claims. It uses motion and visual effects to support the detailing subject, while respecting reduced-motion preferences. It uses GitHub Actions to automate the build and publishing process.

These decisions are connected. The hosting model influences the feature set. The feature set influences the contact flow. The content structure influences how easily the business can maintain the pages. The visual direction influences how images and motion are used. The result is a project that has a defined purpose and a deployment process that can be understood from the repository.

The website should be treated as an evolving business asset. Its accuracy depends on keeping the content, images and contact details current. The source code provides the structure, but the business must supply confirmed service information and genuine examples. Maintaining that distinction is part of keeping the website trustworthy.


## Contact

For questions about the website or detailing services, use the project's Telegram contact: https://t.me/vantachile. The public site is intended to make this contact step easy to find after a visitor has read about the relevant service.


## Reference: service content files

The service content is split across dedicated files. The documented mapping is: automotive detailing in `service-automotive.ts`, ceramic coating in `service-ceramic.ts`, paint correction in `service-correction.ts`, interior detailing in `service-interior.ts`, maintenance plans in `service-maintenance.ts`, aircraft detailing in `service-aircraft.ts`, solar panel coating in `service-solar.ts`, marine detailing in `service-marine.ts`, building window coating in `service-windows.ts` and fleet services in `service-fleet.ts`. These file names are useful starting points when reviewing the text for a particular service. The actual source file should be opened before making assumptions about its fields or data format.


## Reference: main project links

The main external contact link is `https://t.me/vantachile`. The local development address is `http://localhost:3000`. The source documentation identifies the Pages deployment workflow as `.github/workflows/deploy-pages.yml` and the browser screenshot script as `scripts/screens.cjs`. These references are included so a maintainer can move from the project description to the relevant source file without searching the whole repository manually.


## A sensible maintenance routine

A practical maintenance routine begins with content accuracy. Review the service list and contact details whenever the business changes its offer. Review gallery images whenever new approved examples become available. Check that every image path still points to a real file. Run the site locally after changes to shared navigation, identity settings or layout components. Push the change only after the affected pages have been checked. Finally, inspect the GitHub Actions run and open the published website.

This routine does not require a complicated release process. It does require consistency. A site can become inaccurate gradually when contact details change in one place but not another, when a service is no longer offered or when sample imagery remains long after the business has real work to show. Regular review prevents those small problems from accumulating.


## How to read this repository

A new contributor should begin with the package configuration and the application entry structure, then inspect the shared identity settings. After that, review the content modules to understand how page data is represented. The components directory shows how that data is presented. The library directory contains shared helpers. The public directory contains assets. The workflow directory explains how the project is built and published.

This order gives a useful mental model: first understand how the application starts, then how it receives content, then how the content becomes interface elements, and finally how the result is deployed. It is usually more efficient than opening random component files without knowing how they relate to the routes or content model.


## Quick command reference

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local site:

```text
http://localhost:3000
```

Main contact:

```text
https://t.me/vantachile
```

The documented runtime requirement is Node.js 22. Deployment is configured through GitHub Actions, with GitHub Pages set to use the Actions source.

## Final note

This document describes the project according to the available project README and its stated structure. It explains the documented purpose, design choices, technology, source locations and publishing process. It does not claim that unlisted backend features exist, that sample photos are genuine business work, or that every service category is currently available. Those details should be confirmed against the actual repository and the business before being represented as facts.
