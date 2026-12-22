// Projects: the cards on the home page and their case-study pages (/work/<slug>).
//
// Card fields
//   accent: 'purple' | 'blue' | 'neutral'
//   card:   { src, width, height } — the image on the card and in the previous/next links
//   cover:  one or more images shown side by side under the title
//   Images sit on a tinted panel that shows through their white areas.
//   (No card image? Set visual: 'dashboard' | 'mobile' | 'system' | 'research' for placeholder artwork.)
//
// Case study
//   details: shown under the title (role, duration, users, outcomes, timeline, team, tools)
//   sections: each becomes an entry in the sticky table of contents.
//   Blocks inside a section:
//     'text'      — a paragraph. Supports **bold**, *italic* and [links](https://…).
//     'heading'   — a small subheading
//     'quote'     — { text, cite }
//     'image'     — { src, alt, width, height, caption }  (no src = placeholder frame)
//                   panel: true puts graphics with a white background on the tinted panel
//     'outcomes'  — metric cards: { before, after, label, beforeLabel, note }; "before" gets struck through
//                   (before, beforeLabel and note are optional)
//     'list'      — { items: [...] }

export const projects = [
  {
    slug: 'google',
    title: 'Google',
    outcome: '— I worked on Google Vids, Voice, and Meet for Gmail',
    tags: ['iOS', 'Android', 'Web'],
    accent: 'blue',
    card: { src: '/work/google/card.jpg', width: 1800, height: 1468 },
    cover: [
      { src: '/work/google/voice.png', width: 768, height: 777 },
      { src: '/work/google/meet.png', width: 768, height: 628 },
      { src: '/work/google/gmail.png', width: 768, height: 576 },
    ],
    details: {
      role: 'UX/UI designer',
      duration: 'Feb 2019 - Current',
      users: '7M users',
      outcomes: 'GA launch, international expansion to 7+ countries, enterprise client acquisition (43k seats)',
    },
    sections: [
      {
        title: 'About my work',
        blocks: [
          {
            type: 'text',
            text: 'I am currently a UX/UI designer at Google in Sunnyvale, CA. I work on Vids, Google’s online video editor. In the past, I worked on Google Voice, Google’s enterprise cloud telephony solution, as well as other Workspace apps such as Meet and Gmail. I design both enterprise web and client-facing apps.',
          },
          {
            type: 'text',
            text: 'You can see my work at [vids.google.com](https://vids.google.com).',
          },
          {
            type: 'text',
            text: 'You can use Voice at [voice.google.com](https://voice.google.com), or download it on [Google Play](https://play.google.com/store/apps/details?gl=US&hl=en_US&id=com.google.android.apps.googlevoice) and the [App Store](https://apps.apple.com/us/app/google-voice/id318698524).',
          },
          {
            type: 'text',
            text: 'You can use Meet in Gmail at [gmail.com](https://www.gmail.com), or download it on [Google Play](https://play.google.com/store/apps/details?gl=US&hl=en_US&id=com.google.android.gm) and the [App Store](https://apps.apple.com/us/app/gmail-email-by-google/id422689480).',
          },
        ],
      },
    ],
  },
  {
    slug: 'allstate-virtual-assist',
    title: 'Allstate Virtual Assist',
    outcome: '— A video chat app for insurance companies to assess auto & property damage',
    tags: ['iOS', 'Android', 'Web'],
    accent: 'purple',
    card: { src: '/work/allstate-virtual-assist/card.jpg', width: 1800, height: 1468 },
    cover: [
      { src: '/work/allstate-virtual-assist/cover.jpg', width: 1932, height: 890 },
    ],
    details: {
      role: 'Product designer',
      duration: 'May 2016 - May 2017',
      users: '12k+ users, 2k+ enterprise users',
      outcomes: '90% reduction in process time',
    },
    sections: [
      {
        title: 'A beloved project',
        blocks: [
          {
            type: 'text',
            text: 'In 2016, I worked as a product designer for Allstate and became the lead product designer for Virtual Assist. It was my first role with such a large responsibility for the end-to-end design of a product.',
          },
          {
            type: 'text',
            text: 'With nothing but an accounting degree and an extremely quiet voice during presentations, I started off at Allstate with minimal design skills, a lack of product sense, and what I called “coding skills” (I meant HTML/CSS). In a year, this project and its team taught me the essentials of functional UX/UI design; lean, test-driven development; open and honest cross-functional collaboration; and the value of shipping usable, beautiful product that benefits users’ lives as much as companies. It has a permanent place of honor on my portfolio.',
          },
        ],
      },
      {
        title: 'About the app',
        blocks: [
          {
            type: 'text',
            text: 'VA is a video chat app that connects insurance adjusters with customers and repair partners to inspect damage to cars, houses, and other property. Such repair partners include car repair shops, mechanics, and home repair companies and contractors.',
          },
        ],
      },
      {
        title: 'Major outcomes',
        blocks: [
          {
            type: 'text',
            text: 'Virtual Assist took 6 months of design and development to deliver an MVP to production. The MVP consisted of a native iOS app (for repair facilities) and a desktop web app (for Allstate employees to answer calls).',
          },
          {
            type: 'text',
            text: 'When it was first released, only a few repair facilities in the state of Illinois were calling in to two Allstate employees. After a year in production and constant iteration, Virtual Assist had more than 11,000 repair facilities calling in to hundreds of Allstate employees.',
          },
          {
            type: 'text',
            text: 'The product was later expanded to include a native Android app and mobile React/Java web app, and used for end customer calls, as well. Using Virtual Assist, Allstate’s estimating process went from an average of 1 week to 45 minutes. Based on its success, Allstate restructured its location and hiring process around Virtual Assist, opening 6 operation centers nationwide to answer and monitor calls.',
          },
          {
            type: 'outcomes',
            items: [
              {
                before: '168 hr',
                after: '45 min',
                label: 'New Time to Complete Estimate',
                beforeLabel: 'Original Time to Complete Estimate',
                note: 'after 1.5 years in production',
              },
              { after: 'MVP release', label: 'iOS and Web App', note: 'in 6 months of design/development' },
              { after: '70%+', label: 'Estimates Handled Nationwide', note: 'after 1.5 years in production' },
              { after: '2k+', label: 'Active Enterprise Users', note: 'after 1.5 years in production' },
              { after: '12k+', label: 'Active Mobile App Users', note: 'after 1 year in production' },
            ],
          },
        ],
      },
      {
        title: 'Problem space',
        blocks: [
          {
            type: 'text',
            text: 'Like many insurance companies, Allstate has a complicated claims process. When customers file an auto or property claim, insurance companies will inspect the car or house and estimate the cost of repair. Estimating is a large part of many of these companies’ claims processes, and it largely occurs by sending a company employee (an “adjuster”) to physically visit the damaged asset.',
          },
          {
            type: 'text',
            text: 'The adjuster may check the same house or car several times as they are being repaired, to make sure the correct repair costs have been reported.',
          },
          {
            type: 'text',
            text: 'This process is lengthy and costly, and involves sending an adjuster to visit the damaged car or house between 1-5 times. This can lengthen the time it takes to complete a claim by more than a week each time.',
          },
          { type: 'heading', text: 'Main problems' },
          {
            type: 'text',
            text: 'The estimating process is inefficient and costly, due to a lengthy and manual process. This impacts the entire claims process.',
          },
          {
            type: 'list',
            items: [
              'manual process involving travel → high cost, lengthens overall claims process',
              'clients must wait longer for repairs to be finished → bad user experience',
            ],
          },
        ],
      },
      {
        title: 'Discovery & research',
        blocks: [
          {
            type: 'text',
            text: 'An Agile XP product team was created, with a rotating team of one product manager, eight developers, and one product designer. The team was tasked to reduce the inefficiencies in the estimating process by the Allstate business.',
          },
          {
            type: 'text',
            text: 'When I rolled onto the team in the product designer role, I conducted foundational research to understand how the repair process within claims worked. My initial research focused on auto claims for our MVP. I identified major pains and inefficiencies in the process by interviewing both sides of the process - the insurance adjusters, and the shops and partners who conducted repairs.',
          },
          {
            type: 'list',
            items: ['user interviews with 10+ insurance adjusters', 'contextual inquiry with 25+ car repair shops'],
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/repair-shops.jpg',
            width: 2316,
            height: 822,
            alt: 'Three photos from repair shop visits: a car with its front end removed, a car on a lift, and a shop office desk',
          },
        ],
      },
      {
        title: 'Findings',
        blocks: [
          {
            type: 'text',
            text: 'Two major problems from both sides (Allstate and repair facilities) stood out to the team. The same problem appeared on both sides: both Allstate and repair facilities felt that the process was painfully long and costly. Both parties felt that this negatively impacted their business and relationships with their customers.',
          },
          {
            type: 'list',
            items: [
              'adjusters need to contact the repair shops (and vice versa) multiple times throughout the repair process',
              'even a small question often requires an adjuster to travel to the repair shop to inspect the car and ask questions',
              'the repair shop has to wait for the adjuster to visit and approve further repairs; this lengthens the process',
            ],
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/user-findings.jpg',
            width: 1688,
            height: 2043,
            alt: 'Auto repair journey map for a non-DRP facility with the MVP user journey highlighted, above research summaries and quotes from Allstate adjusters and repair facilities',
            panel: true,
          },
        ],
      },
      {
        title: 'Ideation phase',
        blocks: [
          {
            type: 'text',
            text: 'While the problem seemed simple (high inefficiency), the solution was far from simple. It was limited by many key facts discovered during the research phase.',
          },
          {
            type: 'list',
            items: [
              'adjusters need specific information that only applies to insurance; they need to talk to the repair shop',
              'adjusters are rarely able to produce an accurate estimate by just looking at photos of the damaged car',
              'a repair partner needs an adjuster’s guidance to provide the specific information the adjuster is looking for',
            ],
          },
          {
            type: 'text',
            text: 'The team ideated, tested, and iterated on a variety of different ideas that could solve these problems while accounting for these limitations.',
          },
          {
            type: 'text',
            text: 'We decided that MVP would focus on the relationship between repair facilities, mitigation vendors (the equivalent of repair facilities in property), and Allstate. The first feature set would be based on the fact that repair facilities would place a video call, which would be answered by an on-demand adjuster.',
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/ideation.jpg',
            width: 1688,
            height: 928,
            alt: 'Table of ideation results and viability: four ideas with their limitations. The mechanic placing a video call to the adjuster, viable with risk, became the MVP',
            panel: true,
          },
        ],
      },
      {
        title: 'Design & user testing',
        blocks: [
          {
            type: 'text',
            text: 'The app’s design and feature set iterated together several times, based on changing requirements and user testing. The design was worked on by various rotating engineers and designers, including myself.',
          },
          {
            type: 'text',
            text: 'The first iteration was extremely simple, using Allstate branding and a linear flow to let users place a video call. It was a team decision from all three disciplines to keep the feature set and flow extremely minimal until we understood how users would respond to it.',
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/mvp-flow.jpg',
            width: 1536,
            height: 685,
            alt: 'Four phone screens of the first iteration: choosing a claim type, entering claim details, waiting for a representative, and the video call',
            panel: true,
          },
        ],
      },
      {
        title: 'Iterations',
        blocks: [
          {
            type: 'text',
            text: 'I later designed the Android mobile app and mobile web app (for consumers) with the same feature set, which was released while the team refactored the desktop and iOS application. At this point, I became the lead product designer for the app, and was not rotated out for other designers.',
          },
          {
            type: 'text',
            text: 'The later iterations included a more advanced onboarding process, which walked repair facilities and mitigation vendors through inputting their information. This information would be saved when the user returned to the app, helping connect their call to the correct adjuster. In previous iterations, user information was not saved, which I surfaced as a user pain to prioritize in our backlog.',
          },
          {
            type: 'text',
            text: 'Allstate colors and logos were removed in order to white-label the product and sell it as a service to others. Other companies, from repair facilities to other insurance companies, had expressed interest in using the app for themselves.',
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/iteration-flow.jpg',
            width: 1688,
            height: 762,
            alt: 'Four phone screens of the later onboarding: get started, your profile, select company, and permissions',
            panel: true,
          },
        ],
      },
      {
        title: 'Continuous user research & design',
        blocks: [
          {
            type: 'text',
            text: 'I observed the apps being used in production by our users, and also ran continuous user testing for new features. Running user tests and observing real user behavior always generated unexpected results. I observed users opting to use tablets instead of mobile phones, or using the video feature to discuss paper invoices instead of sending an email. Each round of research resulted in iterations in the product’s design.',
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/in-production.jpg',
            width: 2316,
            height: 822,
            alt: "Three photos of the app in use: on a phone, filming a car in a repair shop, and at an adjuster's desk",
          },
        ],
      },
      {
        title: 'Development & implementation',
        blocks: [
          {
            type: 'text',
            text: 'I regularly paired with the XP full-stack developers to understand technical limitations and unblock front-end stories, while coaching them in SASS and CSS. Understanding the basics of our codebase helped me prioritize the backlog when I paired with the PM, as well as identify design bugs in the production software. By pairing with the devs regularly, I was able to initiate other XP product teams to move towards using CSS compilers, recommending SASS as the industry standard.',
          },
          {
            type: 'text',
            text: 'I became the representative for product design in the Allstate claims space, regularly demoing the product to stakeholders and potential clients with the PM and dev anchor. I became an architect for Virtual Assist’s future, which transitioned into architecting the claims space’s overall strategy. I was also a facilitator of the difficult discussions of its future (re-inceptions, scopings, iteration decisions, and kickoffs), where I recommended evolving our approach to user research to become more quantitative.',
          },
          {
            type: 'image',
            src: '/work/allstate-virtual-assist/team.jpg',
            width: 2316,
            height: 822,
            alt: 'Three photos of the team: working at computers, in discussion, and sketches with dot votes',
          },
        ],
      },
      {
        title: 'Retrospective',
        blocks: [
          {
            type: 'text',
            text: 'Virtual Assist was one of Allstate’s most-used apps, and its design was still evolving and changing when I left. Looking back on its more humble beginnings, its unique problem set and rapid expansion offered a lot of challenges for me as a designer.',
          },
          {
            type: 'text',
            text: 'One of the most challenging aspects of the product’s design was balancing design debt with immediate user value - a totally new problem for a learning designer trained on agile and lean, like myself. As a team, we had chosen to focus on designing for the user and business problems which we could solve in the next few months - not the next year.',
          },
          {
            type: 'text',
            text: 'This mindset, while it drove the product’s success, also lent itself heavily to design debt. User testing was able to inform when and why we should focus on long-term or short-term solutioning; as the product was iteratively designed and then released, I conducted regular user observations and user tests over the course of six months. Whenever I brought back poor usability as a finding of testing/observation for a short-term solution, the team knew a longer-term solution was the better path. This valuable learning has stayed with me for the rest of my career.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ava',
    title: 'AVA',
    outcome: '— I designed conversational experiences and led the user acquisition effort for AVA, a machine-learning chatbot for Asurion that resolves issues through natural conversation',
    tags: ['Responsive web'],
    accent: 'purple',
    card: { src: '/work/ava/card.jpg', width: 1350, height: 1101 },
    cover: [
      { src: '/work/ava/cover.jpg', width: 1966, height: 2906 },
    ],
    details: {
      role: 'Principal product designer',
      duration: 'May 2018 - Feb 2019',
      users: '12k+ users, 2k+ enterprise users',
      outcomes: '17% increase in user acquisition',
    },
    sections: [
      {
        title: 'Major outcomes',
        blocks: [
          {
            type: 'text',
            text: 'We surpassed our OKRs a quarter early, increasing user acquisition from 3% of Asurion customers to 20%, and doubling the claims filed.',
          },
          {
            type: 'text',
            text: 'Anticipating a lower FPY and higher bounce rate from the influx of users, myself and the team optimized the experience to maintain these metrics. As a part of this work, we also decreased design and development time for A/B tests to 1.5 weeks from 1.5 months.',
          },
          {
            type: 'outcomes',
            items: [
              {
                before: '3%',
                after: '20%',
                label: 'New User Base',
                beforeLabel: 'Original User Base',
                note: 'in 3 months of design/development',
              },
              {
                before: '500/day',
                after: '1000/day',
                label: 'New Claims Filed',
                beforeLabel: 'Original Claims Filed',
                note: 'in 3 months of design/development',
              },
              {
                before: '30%',
                after: '35%',
                label: 'Post-Acquisition FPY',
                beforeLabel: 'Original FPY (Pre-Acquisition)',
                note: 'in 4 months of design/development',
              },
            ],
          },
        ],
      },
      {
        title: 'Problem space',
        blocks: [
          {
            type: 'text',
            text: 'Customer service and CRM are at the center of Asurion’s business. As a leading provider of device insurance, it has relatively low operational cost aside from the resources it dedicates to its customer service efforts.',
          },
          {
            type: 'text',
            text: 'The AVA product is a machine-learning, natural language processing chatbot meant to reduce Asurion’s operational cost, while also providing a better customer experience. The product performed well as an MVP, proving that it was capable of handling basic problems, such as filing claims, answering questions, and checking customer’s statuses in a conversational way.',
          },
          {
            type: 'text',
            text: 'However, AVA faced a variety of problems that prevented its growth. From a business perspective, AVA wasn’t attracting enough users to show that it could grow. Not only that, AVA’s conversational flows were non-optimal, causing large user dropoff in important features. Its visual and interaction design were both overly simplistic and inconsistent, which appeared untrustworthy or “unfinished” to its users.',
          },
          {
            type: 'text',
            text: 'To discover more about these problems, I conducted research with stakeholders, actual users, representative users, and team members.',
          },
          { type: 'heading', text: 'Main problems' },
          {
            type: 'text',
            text: 'AVA had slow growth, non-optimal flows, and inconsistent design, negatively impacting both user experience and business results.',
          },
        ],
      },
      {
        title: 'Qualitative and quantitative research',
        blocks: [
          { type: 'text', text: 'Low user acquisition was a known problem when I first joined the team.' },
          {
            type: 'text',
            text: 'Asurion customers can opt in to use AVA through a variety of ways, but most of AVA’s traffic came from the web. 100% of Asurion customers who view the website on a mobile device see the option to use AVA.',
          },
          {
            type: 'text',
            text: 'However, only 3% of these users opted to use AVA - an extremely low amount of traffic.',
          },
          {
            type: 'image',
            src: '/work/ava/original-site.jpg',
            width: 2500,
            height: 1071,
            alt: 'The original site on a phone, with the regular web form, the entry into AVA, and the resume web form labeled. 100% of mobile users are able to see the option to enter AVA, but only 3% opt to do so',
            panel: true,
          },
          {
            type: 'text',
            text: 'In order to identify the reasons why users weren’t opting in, I conducted user research with past users who had used AVA to understand the reasons why they picked it. In addition, I user tested the actual website and AVA product with users in representative demographics to understand how a user without context would act. Part of my research was also looking at quantitative data to see what were the most popular paths on both the entry website and AVA itself.',
          },
          {
            type: 'image',
            src: '/work/ava/research.jpg',
            width: 2500,
            height: 2911,
            alt: 'Quantitative data on user choices on web and AVA, above findings and quotes from research with past users and user testing with representative users',
            panel: true,
          },
          {
            type: 'text',
            text: 'A quick analysis of quantitative data for both the web entry into AVA, and AVA itself, showed that starting a new claim and continuing an existing claim were overwhelmingly the most popular user choice.',
          },
          {
            type: 'text',
            text: 'Qualitative user research with past users also revealed why users were not choosing AVA. The AVA option was displayed as a tertiary button that said “Use Claims Assistant”. Users tended to ignore it because of its low visual hierarchy. The content was also too vague to tell the user any useful information. When asked what they could expect from the “Use Claims Assistant” button, user answers greatly varied from a real agent chat to a forum - with 90% of guesses being inaccurate.',
          },
          {
            type: 'text',
            text: 'Once users entered the app, reactions varied, independent of scenario. About half of the users were neutral or positive, and the other half were strongly negative towards the look and feel of the app. The simplistic design made the users feel like they had entered an insecure or third party website.',
          },
        ],
      },
      {
        title: 'Design ideation & strategy',
        blocks: [
          {
            type: 'text',
            text: 'The quantitative and qualitative research pointed to three major problems that were preventing user acquisition from seeing any significant increase on the web.',
          },
          { type: 'heading', text: 'User acquisition problems' },
          {
            type: 'text',
            text: 'The AVA option had (1) low visual hierarchy and (2) confusing content. Once users entered AVA, (3) they did not fully trust its design.',
          },
          {
            type: 'text',
            text: 'Although all three problems were important, based on the research I had done, we viewed the first and second problem as being top priority. Once more users were entering the app, we would monitor AVA’s bounce rate for these new users to assess the third problem’s priority.',
          },
          {
            type: 'text',
            text: 'I ideated with the team on minimal ways we could validate these problem’s impact. Each idea did well in user testing, but there were unknowns about development. Another team owned the website which allowed users to enter AVA - we didn’t know their development capabilities, priorities, and relationship with us. Our team had never done an A/B test outside of AVA before, so we didn’t know how we might impact other important metrics by testing on the web.',
          },
          { type: 'heading', text: 'Risks and blockers' },
          {
            type: 'text',
            text: 'Our solution had a dependency on another team, which posed many unknowns about development and the risks of implementation.',
          },
          {
            type: 'text',
            text: 'There were many ideas which came out of ideation that I worked on. Based on user testing results, each design had anticipated advantages and disadvantages, as well as anticipated risks. With the additional development risk in mind, we decided on a step-by-step approach.',
          },
          {
            type: 'text',
            text: 'We would start with the most minimal of the designs, and direct 5% of web traffic to it. Once we were confident it wouldn’t severely or adversely affect an unanticipated metric, we would increase it to 25% and monitor performance.',
          },
          {
            type: 'image',
            src: '/work/ava/phase-1.jpg',
            width: 2500,
            height: 2703,
            alt: 'Phone designs for Phase 1A, the most minimal idea, and Phase 1.5, the original design for Phase 1',
            panel: true,
          },
          {
            type: 'image',
            src: '/work/ava/phase-2.jpg',
            width: 2500,
            height: 2527,
            alt: "Phone designs for Phase 2A, which takes up more space to explain AVA's capabilities, and Phase 2B, which uses stronger calls to action",
            panel: true,
          },
          {
            type: 'text',
            text: 'Depending on each design’s performance, we would either progress to the next stage or reassess and pivot.',
          },
        ],
      },
      {
        title: 'Development and results',
        blocks: [
          {
            type: 'text',
            text: 'The quantitative and qualitative research pointed to three major problems that were preventing user acquisition from seeing any significant increase on the web.',
          },
          {
            type: 'image',
            src: '/work/ava/ab-test-timeline.jpg',
            width: 2500,
            height: 1046,
            alt: 'Development timeline of web A/B tests: design and development time, and the percentage of customers who opted for AVA, for each phase',
            panel: true,
          },
          {
            type: 'text',
            text: 'Despite its simplistic design, Phase 1 took 45 days to design and develop, with development taking up more than 60% of the time. Its low-risk design yielded its expected low reward result: an increase from 3% to 8% of users choosing AVA.',
          },
          {
            type: 'text',
            text: 'The long development time was a result of the lack of front-end developers on the web team who could develop the UI, implement the A/B test, and implement tracking. The web team developers explained that developing the UI was the lengthiest part of the process.',
          },
          {
            type: 'text',
            text: 'Based on Phase 1, we decided to implement Phase 2 in parallel with a different approach. Instead of handing off my design to the developers right away, I developed a prototype of the UI myself. I would then pair with the web team’s developers (who acted as QA) to implement the A/B test on the web and monitor results.',
          },
          {
            type: 'text',
            text: 'Considering how aggressive Phase 2 was, we anticipated both higher user acquisition and higher risk. In comparison to Phase 1’s increase to 8%, Phase 2 acquired 20% of users on average. AVA’s bounce rate and FPY for Phase 1 and Phase 2 were maintained, but the entry website’s bounce rate was negatively affected, increasing by 5%. In our next steps, we plan to iterate on both Phases in order to maximize the positive results and minimize the negative.',
          },
        ],
      },
      {
        title: 'Next steps',
        blocks: [
          {
            type: 'text',
            text: 'The next steps in the user acquisition effort is to advance both the Phase 1 and Phase 2 strategies to find the right balance between user acquisition and other important metrics (such as FPY and bounce rate).',
          },
          {
            type: 'text',
            text: 'Iterating on both results can yield a better balance between all of these success metrics. Based on Phase 1.5 and Phase 2.5, the Phase 3 design can either iterate on the winner of these two ideas, or be something completely new.',
          },
        ],
      },
    ],
  },
  {
    slug: 'uxd-with-me',
    title: 'UXD With Me',
    outcome: '— I mentor UX/UI designers to help them get their first job',
    tags: ['Mentorship'],
    accent: 'blue',
    card: { src: '/work/uxd-with-me/card.jpg', width: 1800, height: 1468 },
    cover: [
      { src: '/work/uxd-with-me/card.jpg', width: 1800, height: 1468 },
    ],
    details: {},
    sections: [
      {
        title: 'Mentorship',
        blocks: [
          {
            type: 'text',
            text: 'I’ve mentored and interviewed more than 100 designers of all levels. My mentorship is targeted towards entry-level UX/UI designers with proficient skills who struggle to break into their first UX role.',
          },
          {
            type: 'text',
            text: 'I’m planning to expand my mentorship to help more designers find their footing in a competitive industry.',
          },
          { type: 'text', text: 'More coming soon.' },
        ],
      },
    ],
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
