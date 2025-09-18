import Student1 from '../pages/HomePage/assets/student1.png';
import Student2 from '../pages/HomePage/assets/student2.png';
import Student3 from '../pages/HomePage/assets/student3.png';
import Student4 from '../pages/HomePage/assets/student4.png';
import Student5 from '../pages/HomePage/assets/student5.png';
import Student6 from '../pages/HomePage/assets/student6.png';
import Student7 from '../pages/HomePage/assets/student7.png';
import Student8 from '../pages/HomePage/assets/student8.png';
import Student10 from '../pages/HomePage/assets/student10.png';
import DuTimes from '../pages/HomePage/assets/du_times.svg';
import Company5 from '../pages/HomePage/assets/company5.svg';
import Company3 from '../pages/HomePage/assets/company3.svg';
import Company6 from '../pages/HomePage/assets/company6.svg';
import Company8 from '../pages/HomePage/assets/company8.svg';
import Company10 from '../pages/HomePage/assets/company10.svg';
import Company7 from '../pages/HomePage/assets/company7.svg';
import Company1 from '../pages/HomePage/assets/groupm.svg';
import Company2 from '../pages/HomePage/assets/billeasy.svg';
import Signup from '../pages/HomePage/assets/signup.png'
import QuizComplete from '../pages/HomePage/assets/quiz.png'
import CourseUnlocked from '../pages/HomePage/assets/unlockMskill.png'
import CompleteMskill from '../pages/HomePage/assets/mskillComplete.png'
import completemskil1day from '../pages/HomePage/assets/completemskill1day.png'


const Constants = {
    Mixpanel: {
        LOG_IN: "Log In",
        PHONE_NUMBER_VERIFIED: "Phone Number Verified",
        /* Landing Page Events */
        LANDING_PAGE_VISIT: "Landing Page Visit",
        ONBOARDING_STEP_ONE: "Onboarding Step 1",
        ONBOARDING_STEP_TWO: "Onboarding Step 2",
        ONBOARDING_STEP_THREE: "Onboarding Step 3",
        ONBOARDING_STEP_FOUR: "Onboarding Step 4",
        ONBOARDING_STEP_FIVE: "Onboarding Step 5",
        /* Home Page Events */
        HOMEPAGE_VISIT: "Home Page Visit",
        CONTINUE_LEARNING_CLICK: "Continue Learning Click",
        CONTINUE_LEFT_OFF_CLICK: "Continue Left Off Click",
        LOOK_UP_SKILL_CLICK: "Look Up Skill Click",
        BECAUSE_ENROLLED_CLICK: "Because You Enrolled Click",
        FEATURED_SKILL_CLICK: "Featured Skill Click",
        REQUEST_COURSE_SUBMIT: "Request Course Submit",
        BECAUSE_YOU_SEARCHED_FOR: "Because You Searched Click",
        BASED_ON_YOUR_SEARCH: "Based On Your Search Click",
        MOST_VIEWED_SKILL: "Most Viewed Skill Click",
        MOST_VIEWED_MICRO_SKILL: "Most Viewed Micro Skill Click",
        OUR_TOP_PICK_CLICK: "Our Top Pick Click",
        COURSES_TO_GET_STARTED: "Courses To Get Started Click",
        /* Skill Page Events */
        SKILL_LISTING_PAGE_VISIT: "Skill Listing Page Visit",
        SKILL_ENROLLED: "Skill Enrolled",
        /* Microskill Page Events */
        MICROSKILL_LISTING_PAGE_VISIT: "Micro-Skill Listing Page Visit",
        /* Content Player Events */
        CONTENT_PLAYER_VISIT: "Content Player Visit",
        VIDEO_LESSON_STARTED: "Video Lesson Started",
        QUIZ_ATTEMPT: "Quiz Question Attempted",
        QUIZ_COMPLETE: "Quiz Completed",
        NOTES_CLICK: "Notes Click (Player)",
        DOUBTS_CLICK: "Doubts Click (Player)",
        RELATED_CLICK: "Related Click (Player)",
        VIDEO_PLAYER_PLAY: "Video Lesson Played",
        VIDEO_PLAYER_PAUSE: "Video Lesson Paused",
        /* Dropdown clicks */
        DROPDOWN_COURSE_CLICK: "Dropdown Course Click",
        DROPDOWN_SKILL_CLICK: "Dropdown Skill Click",
        /* Mobile Sidebar Clicks */
        MB_SIDEBAR_COURSE_CLICK: "Mobile Sidebar Course Click",
        MB_SIDEBAR_SKILL_CLICK: "Mobile Sidebar Skill Click",
        /* Certificate Actions */
        CERTIFICATE_DOWNLOAD_CLICK: "Certificate Download Clicked",
        /* Profile Page */
        PROFILE_PAGE_VISIT: "Profile Page Visit",
        /* Mega Menu */
        MEGA_MENU_CLICK: "Mega Menu Click",
        /* Footer */
        START_PREMIUM_CLICK: "Start Premium Click",
        /* Market Place */
        MARKET_PLACE_VISIT: "Market Place Page Visit",
        /* Banner CTA Clicks */
        AD_BANNER_CLICK: "Ad Banner CTA Click",
        // Pricing Page Clicks
        PRICING_PAGE_VISIT: "Visited Pricing Page",
        PURCHASED_COINS: "Purchased Coins",
        PURCHASED_SUBSCRIPTION: "Purchased Subscription",

        CLICKED_LTPRO: "Clicked LT-Pro Button", //clicked on button
        CLICKED_LTPROPLUS: "Clicked LT-Pro Plus Button",
        CLICKED_LTX: "Clicked LT-X Button",
        CLICKED_LTMAX: "Clicked LT-Max Buttton",

        CLICKED_LTPRO_CARD: "Clicked LT-Pro Card", //clicked on card
        CLICKED_LTPROPLUS_CARD: "Clicked LT-Pro Plus Card",
        CLICKED_LTX_CARD: "Clicked LT-X Card",
        CLICKED_LTMAX_CARD: "Clicked LT-MAX Card",

        REQUESTED_HELP: "Clicked Career Request Help", //kholne pe hai
        CHECKED_ELIGIBILITY: "Checked Eligibility",

        ACCEPTED_CHALLENGE: 'Accepted One-day Challenge',
        DECLINED_CHALLENGE: 'Declined One-day Challenge',

        JOB_APPLIED: 'Job Applied',
        PAYMENT_ATTEMPT: 'Payment_Attempt',
        JOB_APPLICATION_ATTEMPT: 'Job_Application_Attempt', //Available jobs
        JES_STARTED: "JES_STARTED",
        JES_CALCULATED: "JES Calculated",
        JES_ENTRY_NAVBAR_ICON: "JES Entry from navbar Icon",
        JES_ENTRY_MENU_ICON: "JES Entry from User menu",
        JES_ENTRY_NAVBAR_ICON: "JES Entry from navbar Icon",
        JES_ENTRY_CERTIFICATE_ICON: "JES Entry from Certificate section",

        SELECTED_LT_MAX_BOOSTER: 'Clicked LT Max Booster',
        SELECTED_LT_X_BOOSTER: 'Clicked LT x Booster',
        SELECTED_LT_PRO_BOOSTER: 'Clicked LT pro Booster',

        WEEKLY_LEADERBOARD_TOGGLE : 'WEEKLY_LEADERBOARD_TOGGLE',

        WALL_EXPLORE : '8D Wall- Explore',
        WALL_DOWNGRADE_1: '8D Wall- Downgrade 1',
        WALL_DOWNGRADE_2 : '8D Wall- Downgrade 2',
        WALL_DOWNGRADE_3 : '8D Wall- Downgrade 3',
        WALL_VISIT_OVERALL : '8D Wall- Visit',
        WALL_UNLOCK : '8D Wall- Unlock 299',
        WALL_EXPLORE_ALL : '8D Wall- ExploreAll',
        WALL_EXPLORE_MAX : '8D Wall- ExploreMax',
        WALL_DOWNGRADE_EXIT : '8D Wall- Downgrade Exit',
        WALL_VISIT_BOT :  '8D Wall WA Visit',


        SHARE_CERTIFICATE_CLICKED: 'Share_certificate_clicked',

        CHAT_WIDGET_CLICKED: 'Chat Widget Clicked',
        CHAT_WIDGET_CLOSED: 'Chat Widget Closed',

        HOME_PAGE_BANNER_1:  'Home Page Banner 1 clicked',
        HOME_PAGE_BANNER_2: 'Home Page Banner 2 clicked',

        // New Onboarding Page
        NEW_ONBOARDING_PAGE: 'New Onboarding Page Loaded',
        NEW_ONBOARDING_PAGE_COURSE_SELECTED: 'New Onboarding Page Course Selected',
        NEW_ONBOARDING_PAGE_SKILL_SELECTED: 'New Onboarding Page Skill Selected',
        NEW_ONBOARDING_PAGE_CUSTOM_SKILL_SELECTED: 'New Onboarding Page Custom Skill Selected',
        NEW_ONBOARDING_PAGE_GOAL_SELECTED: 'New Onboarding Page Goal Selected',
        NEW_ONBOARDING_PAGE_ROLE_SELECTED: 'New Onboarding Page Role Selected',
        NEW_ONBOARDING_PAGE_TIME_SELECTED: 'New Onboarding Page Time Selected',
        NEW_ONBOARDING_PAGE_SKILL_LEVEL_SELECTED: 'New Onboarding Page Skill Level Selected',
        NEW_ONBOARDING_PAGE_ODD_USER_PAGE: 'New Onboarding Page Odd User Page Loaded',
        NEW_ONBOARDING_PAGE_ODD_USER_TOP_PERSONALISE_PAYMENT: 'New Onboarding Page Odd User Page Top Payment Button Was Clicked',
        NEW_ONBOARDING_PAGE_ODD_USER_BOTTOM_PERSONALISE_PAYMENT: 'New Onboarding Page Odd User Page Bottom Payment Button Was Clicked',
        NEW_ONBOARDING_PAGE_ODD_USER_TOP_NORMAL: 'New Onboarding Page Odd User Page Top Normal Button Was Clicked',
        NEW_ONBOARDING_PAGE_ODD_USER_BOTTOM_NORMAL: 'New Onboarding Page Odd User Page Bottom Normal Button Was Clicked',
        NEW_ONBOARDING_PAGE_EVEN_USER_PAGE: 'New Onboarding Page Even User Page Loaded',

        // Personalise Flow
        PERSONALISE_PAGE_QUESTION_LOADER: 'Personalise Page Question Loader Page Loaded',

        // Personalise Page Question Page Loaded
        PERSONALISE_PAGE_QUESTION: 'Personalise Page Question Page Loaded', 
        PERSONALISE_PAGE_QUESTION_1: 'Personalise Page Question 1 Answered', 
        PERSONALISE_PAGE_QUESTION_2: 'Personalise Page Question 2 Answered', 
        PERSONALISE_PAGE_QUESTION_3: 'Personalise Page Question 3 Answered', 
        PERSONALISE_PAGE_QUESTION_4: 'Personalise Page Question 4 Answered', 
        PERSONALISE_PAGE_QUESTION_5: 'Personalise Page Question 5 Answered',
        PERSONALISE_PAGE_QUESTION_6: 'Personalise Page Question 6 Answered',
        PERSONALISE_PAGE_QUESTION_7: 'Personalise Page Question 7 Answered',
        PERSONALISE_PAGE_QUESTION_1_REANSWERED: 'Personalise Page Question 1 Answered Again', 
        PERSONALISE_PAGE_QUESTION_2_REANSWERED: 'Personalise Page Question 2 Answered Again', 
        PERSONALISE_PAGE_QUESTION_3_REANSWERED: 'Personalise Page Question 3 Answered Again', 
        PERSONALISE_PAGE_QUESTION_4_REANSWERED: 'Personalise Page Question 4 Answered Again', 
        PERSONALISE_PAGE_QUESTION_5_REANSWERED: 'Personalise Page Question 5 Answered Again',
        PERSONALISE_PAGE_QUESTION_6_REANSWERED: 'Personalise Page Question 6 Answered Again',
        PERSONALISE_PAGE_QUESTION_7_REANSWERED: 'Personalise Page Question 7 Answered Again',
        PERSONALISE_PAGE_ANALYSIS_LOADER: 'Personalise Page Analysis Loader Was Loaded',

        // Personalise Page Analysis
        PERSONALISE_PAGE_ANALYSIS: 'Personalise Page Analysis Page Was Loaded',
        PERSONALISE_PAGE_ANALYSIS_TOP_PERSONALISE_PAYMENT: 'Personalise Page Analysis Top Payment Button Was Clicked',
        PERSONALISE_PAGE_ANALYSIS_BOTTOM_PERSONALISE_PAYMENT: 'Personalise Page Analysis Bottom Payment Button Was Clicked',
        PERSONALISE_PAGE_ANALYSIS_TOP_NORMAL: 'Personalise Page Analysis Top Normal Button Was Clicked',
        PERSONALISE_PAGE_ANALYSIS_BOTTOM_NORMAL: 'Personalise Page Analysis Bottom Normal Button Was Clicked',

        // Skip Button
        PERSONALISE_PAGE_SKIP: 'Personalise Skip Button Was Clicked',

        // Skip Button Odd User
        ODD_USER_SKIP_BUTTON: 'Odd User Skip Button Was Clicked',

        //Certificate Verification
        CERTIFICATE_PAGE_VISIT : 'Certificate Verification Page Visited',
        BUILD_PERSONALISED_COURSE_BUTTON_CLICKED : 'Certificate Verification Page Personalise button was Clicked',
        GET_CERTIFIED_BUTTON_CLICKED: 'Certificate Verification Page Get Certified button was Clicked',
        TEST_AND_CERTIFIY_BUTTON_CLICKED: 'Certificate Verification Page Test and Certify button was Clicked',
        COMPARE_YOUR_SCORE_BUTTON_CLICKED: 'Certificate Verification Page Compare Your score button was Clicked',
        SUBMIT_BUTTON_CLICKED : 'Certificate Verification Page Submit Button Clicked',
        BUILD_PERSONALISED_COURSE_BUTTON_CLICKED_FORM : 'Certificate Verification Page Personalise button was Clicked from form',
        GET_CERTIFIED_BUTTON_CLICKED_FORM : 'Certificate Verification Page Get Certified button was Clicked from form',


        CERTIFICATE_VERIFICATION_DEFAULT_PAGE_LOADED: 'Certificate Verification Default Page was Loaded',
        CERTIFICATE_VERIFICATION_DEFAULT_VERIFY_CERTIFICATE_CLICKED: 'Certificate Verification Default Verify Certificate button was Clicked',
        CERTIFICATE_VERIFICATION_DEFAULT_GET_CERTIFIED_CLICKED: 'Certificate Verification Default Get Certified button was Clicked',
        CERTIFICATE_VERIFICATION_DEFAULT_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Default Build Personalised Course button was Clicked',
        CERTIFICATE_VERIFICATION_DEFAULT_EXPLORE_COURSES_CLICKED: 'Certificate Verification Default Explore 1240 Courses button was Clicked',
        CERTIFICATE_VERFIICATION_DEFAULT_STICY_CTA_GET_CERTIFIED_CLICKED: 'Certificate Verification Default Sticky CTA Get Certified button was Clicked',
        CERTIFICATE_VERIFICATION_DEFAULT_STICKY_CTA_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Default Sticky CTA Build Personalised Course button was Clicked',


        CERTIFICATE_VERIFICATION_FORM_LOADED: 'Certificate Verification Form was Loaded',
        CERTIFICATE_VERIFICATION_FORM_CONTINUE_WITH_LINKEDIN_CLICKED: 'Certificate Verification Form Continue with linkedin button was clicked',
        CERTIFICATE_VERIFICATION_FORM_VIEW_USER_CERTIFICATE_CLICKED: 'Certificate Verification Form View User Certificate button was clicked',
        CERTIFICATE_VERIFICATION_FORM_GET_CERTIFIED_CLICKED: 'Certificate Verification Form Get certified button was clicked',
        CERTIFICATE_VERIFICATION_FORM_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Form Build Personalise Course button was clicked',
        

        //
        CERTIFICATE_VERIFICATION_OWNER_PAGE_LOADED: 'Certificate Verification Owner Page was Loaded',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_LIKE_BUTTON_CLICKED: 'Certificate Verification Owner Page Like button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_SHARE_BUTTON_CLICKED: 'Certificate Verification Owner Page Share button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_DOWNLOAD_BUTTON_CLICKED: 'Certificate Verification Owner Page Download button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_COMMENT_COUNT_BUTTON_CLICKED: 'Certificate Verification Owner Page Comment count button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_COMMENT_BUTTON_CLICKED: 'Certificate Verification Owner Page Comment button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_VIEW_ALL_COMMENTS_BUTTON_CLICKED: 'Certificate Verification Owner Page View All comments button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_UPLOAD_CV_AND_LINKEDIN_CLICKED : 'Certificate Verification Owner Page Upload CV and LinkedIn button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_UPLOAD_CV_BUTTON_CLICKED: 'Certificate Verification Owner Page Upload CV button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_REPLACE_CV_BUTTON_CLICKED: 'Certificate Verification Owner Page Replace CV button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_LINKEDIN_PROFILE_SELECTED: 'Certificate Verification Owner Page LinkedIn profile was selected',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_CV_AND_LINKEDIN_SUBMIT_BUTTON_CLICKED: 'Certificate Verification Owner Page CV and LinkedIn submit button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_RECOMMENDED_SKILLS_PILL_CLICKED: 'Certificate Verification Owner Page Recommended skills pill was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_GET_CERTIFIED_CLICKED: 'Certificate Verification Owner Page Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Owner Page Build Personalised Course button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_EDIT_BUTTON_CLICKED: 'Certificate Verification Owner Page Edit button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_STICKY_CTA_GET_CERTIFIED_CLICKED: 'Certificate Verification Owner Page Sticky CTA Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_OWNER_PAGE_STICKY_CTA_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Owner Page Sticky CTA Build Personalised Course button was clicked',


        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_LOADED: 'Certificate Verification Recruiter Page was Loaded',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_LIKE_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Like button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_SHARE_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Share button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_DOWNLOAD_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Download button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_COMMENT_COUNT_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Comment count button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_COMMENT_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Comment button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_VIEW_ALL_COMMENTS_BUTTON_CLICKED: 'Certificate Verification Recruiter Page View All comments button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_REQUEST_CV_BUTTON_CLICKED : 'Certificate Verification Recruiter Page Request CV button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_REQUEST_INTERVIEW_BUTTON_CLICKED : 'Certificate Verification Recruiter Page Request Interview button was clicked',

         CERTIFICATE_VERIFICATION_RECRUITER_PAGE_REQUEST_CV_SUBMIT_BUTTON_CLICKED : 'Certificate Verification Recruiter Page Request CV Submit button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_REQUEST_INTERVIEW_SUBMIT_BUTTON_CLICKED : 'Certificate Verification Recruiter Page Request CV Interview button was clicked',

        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_CV_AND_LINKEDIN_SUBMIT_BUTTON_CLICKED: 'Certificate Verification Recruiter Page CV and LinkedIn submit button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_RECOMMENDED_SKILLS_PILL_CLICKED: 'Certificate Verification Recruiter Page Recommended skills pill was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_GET_CERTIFIED_CLICKED: 'Certificate Verification Recruiter Page Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Recruiter Page Build Personalised Course button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_EXPLORE_1240_COURSES_CLICKED : 'Certificate Verification Recruiter Page Explore 1240 Courses button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_EDIT_BUTTON_CLICKED: 'Certificate Verification Recruiter Page Edit button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_STICKY_CTA_GET_CERTIFIED_CLICKED: 'Certificate Verification Recruiter Page Sticky CTA Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_RECRUITER_PAGE_STICKY_CTA_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Recruiter Page Sticky CTA Build Personalised Course button was clicked',



        CERTIFICATE_VERIFICATION_NORMAL_PAGE_LOADED: 'Certificate Verification Normal Page was Loaded',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_LIKE_BUTTON_CLICKED: 'Certificate Verification Normal Page Like button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_SHARE_BUTTON_CLICKED: 'Certificate Verification Normal Page Share button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_DOWNLOAD_BUTTON_CLICKED: 'Certificate Verification Normal Page Download button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_COMMENT_COUNT_BUTTON_CLICKED: 'Certificate Verification Normal Page Comment count button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_COMMENT_BUTTON_CLICKED: 'Certificate Verification Normal Page Comment button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_VIEW_ALL_COMMENTS_BUTTON_CLICKED: 'Certificate Verification Normal Page View All comments button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_REQUEST_CV_SUBMIT_BUTTON_CLICKED: 'Certificate Verification Normal Page Request CV submit button was clicked',
         CERTIFICATE_VERIFICATION_NORMAL_PAGE_REQUEST_CV_BUTTON_CLICKED: 'Certificate Verification Normal Page Request CV submit button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_GET_PERSONALIZED_PATH_CLICKED: 'Certificate Verification Normal Page Get Personalised path was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_RECOMMENDED_SKILLS_PILL_CLICKED: 'Certificate Verification Normal Page Recommended skills pill was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_GET_CERTIFIED_CLICKED: 'Certificate Verification Normal Page Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Normal Page Build Personalised Course button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_EDIT_BUTTON_CLICKED: 'Certificate Verification Normal Page Edit button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_EXPLORE_1240_COURSES_CLICKED : 'Certificate Verification Normal Page Explore 1240 Courses button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_STICKY_CTA_GET_CERTIFIED_CLICKED: 'Certificate Verification Normal Page Sticky CTA Get Certified button was clicked',
        CERTIFICATE_VERIFICATION_NORMAL_PAGE_STICKY_CTA_BUILD_PERSONALIZED_COURSE_CLICKED: 'Certificate Verification Normal Page Sticky CTA Build Personalised Course button was clicked',



        CERTIFICATE_VERIFICATION_PAGE_EDIT_FORM_LOADED: 'Certificate Verification Edit Form was Loaded',
        CERTIFICATE_VERIFICATION_PAGE_EDIT_FORM_UPDATE_DETAILS_CLICKED : 'Certificate Verification Edit Form Update Details button clicked',


        //Hompage
        CONTINUE_LEARNING_PERSONALIZE_CLICK : 'Homepage Personalise Continue Learning Clicked',

        //course page
        COURSE_PAGE_LESSON_LIST_CLICKED : 'Course Page lesson list clicked',
        COURSE_PAGE_INFO_CARD_CLICKED : 'Course Page info card clicked',

        //LinkedIn share
        LINKEDIN_SHARE_CLICKED : 'linkedin_share_clicked',
        LINKEDIN_SHARED : 'linkedin_shared'
    
    }
}
export const API_ABLY_KEY= 'kmbGlg.6hqOIg:A6_oYylROx14oDf2P0i8UD9NByDdhyYhdO70pPSAVYQ'


export const verificationFaqs = [
    {
        id: 0,
        question: <div className=''>Which companies value this certificate?</div>,
        answer: <div>
            This certificate is valued by <b>over 1100+ top employers</b> — from <b>fast-growing startups</b> to <b>global MNCs</b>. It's built on 
            LearnTube's <b>P.E.A.K.S. framework</b>, co-developed with experts from top 100 MNCS & Startups, and <b>recognised by 
            Google</b>.
            <br/>
            Over <b>12 lakh professionals and students</b> have used LearnTube certifications to <b>land interviews, promotions, and job 
            offers</b>.
            <br/>
            By sharing yours, you're showing you're <b>industry-ready and trusted by the best</b>.
        </div>
    },
    {
        id: 1,
        question: <div className=''>How does sharing now 5X my job chances?</div>,
        answer: <div>
            Sharing creates visibility where it matters. Recruiters scan LinkedIn for <b>recent, relevant achievements</b>, and a verified 
            certificate leads to <b>more views, callbacks, shortlists, and a stronger presence in interviews</b>.
            <br/>
            It tells hiring teams: <i>I'm not just certified — I'm proactive, upskilled, and ready to contribute</i>.
            <br/>
            Further, <b>LinkedIn amplifies fresh achievements</b>. Sharing within 24 hours boosts visibility.
        </div>
    },
    {
        id: 2,
        question: <div className=''>How does sharing on Instagram or WhatsApp boost my career?</div>,
        answer: <div>
            By sharing your achievements with <b>friends, colleagues, and alumni</b> — you are making your growth <b>visible</b> to the people 
            who are most likely to refer or recommend you. You are building <b>top-of-mind recall</b>, leading to <b>referrals, role suggestions 
            and direct DMs</b> about opportunities.
        </div>
    },
    {
        id: 5,
        question: <div className=''>What if I haven't updated my LinkedIn profile or don't have many connections?</div>,
        answer: <div>
            That's totally fine. Even if your network is small, <b>LinkedIn amplifies fresh certifications</b> — especially in the first 24 hours
            to a wider network helping you add more connections.
            <br/>
            <b>You will get noticed</b>, grow your network, and start showing up in recruiter searches — all without posting often.
        </div>
    },
    {
        id: 4,
        question: <div className=''>I’m not looking for a job - why share now?</div>,
        answer: <div>
            Even better. Sharing today helps you <b>build long-term professional presence</b>. It shows growth, boosts credibility in your 
            network, and often leads to <b>unexpected referrals</b> or collaboration invites.
            <br/>
            Your <b>future self will thank you</b> — when it's time to apply, your profile is already doing the talking.
        </div>
    },
    {
        id: 3,
        question: <div className=''>How does LearnTube guarantee 2X higher reach on sharing?</div>,
        answer: <div>
            LearnTube gives you a <b>1-click Share</b> with <b>professionally written text</b> designed and tested to get users <b>1200+ views on 
            average</b> across <b>LinkedIn, Instagram and WhatsApp</b>.
            <br/>
            Your post includes your <b>verified certificate, a link for proof</b>, and is ready to share on the most popular platforms — No 
            guesswork, just <b>2X higher reach, great comments and reactions</b>.
        </div>
    },
    {
        id: 6,
        question: <div className=''>Will it look like I'm bragging if I share?</div>,
        answer: <div>
            Not at all. Sharing your growth isn't bragging — it's <b>professional signalling</b>.
            <br/>
            Whether on LinkedIn, Instagram, or WhatsApp, you're not saying <b>"Look at me,"</b> you're saying <i>"I'm learning, growing, and 
            showing up."</i> That's exactly the mindset respected in today's workforce — especially when continuous learning matters.
        </div>
    },
    {
        id: 7,
        question: <div className=''>What referral benefits do I get for sharing?</div>,
        answer: <div>
            When you share, your post includes a <b>referral link</b>.
            <br/>
            If friends, colleagues, or family sign up using it, <b>both of you earn LearnTube credits</b> that can be used toward <b>courses, 
            certifications, or exclusive rewards</b>. Your growth helps others grow too!
        </div>
    },
];
export const userActivity = {
    QUIZ_COMPLETION: { type: "quiz_completion", cost: 0, },
    ASK_DOUBT_NORMAL: { type: "ask_doubt_normal", cost: 10 },
    ASK_DOUBT_EXPERT: { type: "ask_doubt_expert", cost: 70 },
    ASK_TASK_REVIEW: { type: "ask_task_review", cost: 200 },
    UNLOCK_FAQ_SECTION: { type: "unlock_faq_section", cost: 10 },
    SYNC_GOOGLE_CONTACTS: { type: "sync_google_contacts", cost: 0 },
    NEW_USER_REFERRAL: { type: "new_user_referral", cost: 0 },
    CERTIFICATE_DOWNLOAD_CLICK : {type : "certificate_download_button_clicked" , cost: 0},
    DOWNLOAD_PAID_CERTIFICATE: { type: "download_paid_certificate", cost: 100 },
    DOWNLOAD_FREE_CERTIFICATE: { type: "download_free_certificate", cost: 0 },
    LESSON_WATCHED: { type: "lesson_watched", cost: 0 },
    LESSON_COMPLETED: { type: "lesson_completed", cost: 0 },
    NEW_SEARCH: { type: "new_search", cost: 0 },
    COURSE_ENROLLED: { type: "course_enrolled", cost: 0 },
    ADDED_NOTE: { type: "added_note", cost: 0 },
    WRONG_ANSWER_PENALTY: { type: "wrong_answer_penalty", cost: 20 },
    SHARE_WHATSAPP: { type: "share_whatsapp", cost: 0 },
    SHARE_FACEBOOK: { type: "share_facebook", cost: 0 },
    SHARE_LINKEDIN: { type: "share_linkedin", cost: 0 },
    SHARE_TWITTER: { type: "share_twitter", cost: 0 },
    SHARE_MESSENGER: { type: "share_messenger", cost: 0 },
    ANSWER_DOUBT: { type: "answer_doubt", cost: 0 },
    MSKILL_COMPLETED: { type: "mskill_completed", cost: 0 },
    UNSUBSCRIBED: { type: "unsubscribed", cost: 0 },
    SUBSCRIBED: { type: "subscribed", cost: 0 },
    LESSON_STARTED: { type: "lesson_started", cost: 0 },
    CHALLENGE_ACCEPTED: { type: "challenge_accepted", cost: 0 },
    CHALLENGE_COMPLETED: { type: "challenge_completed", cost: 0 },
    CONTACT_SUPPORT: { type: "contact_support", cost: 0 },
    SIGNIN: { type: "signin", cost: 0 },
    SIGNUP: { type: "signup", cost: 0 },
    DOWNLOAD_PAID_CERTIFICATE_SKILL: { type: "download_paid_certificate_skill", cost: 500 },
    DOWNLOAD_FREE_CERTIFICATE_SKILL: { type: "download_free_certificate_skill", cost: 0 },
    WEBINAR_REGISTRATION_PAID: { type: 'webinar_registration', cost: 200 },
    WEBINAR_REGISTRATION_FREE: { type: 'webinar_registration_free', cost: 0 },
    JOB_APPLICATION_SUCCESS: { type: 'job_application_success', cost: 0 },
    JOB_APPLICATION_ATTEMPT: { type: 'job_application_attempt', cost: 0 },
    PAYMENT_ATTEMPT: { type: 'payment_attempt', cost: 0 }

}

export const discountActivity = {
    ASK_DOUBT: { type: "ask_doubt", message: 'Asking your First Doubt on Platform' },
    MSKILL_COMPLETED: { type: "mskill_completed", message: "Completing your First Micro-skill" },
    MSKILL_ENROLLED: { type: "mskill_enrolled", message: 'Enrolling Into your First Micro-skill' },
    COMPLETED_TWO_LESSONS_IN_SKILL: { type: "completed_two_lessons_in_skill", message: "Completing two lessons" },
    COMPLETED_TWO_MSKILL: { type: 'two_mskill_completed', message: 'Completing two mskills' },
    COMPLETED_THREE_MSKILL: { type: 'three_mskill_completed', message: 'Completing three mskills' },
    TRIAL_ENDED: { type: 'trial_ended', message: 'Completing LT-Max Trial Period' },
}

export const leadScoringActivity = {
    PURCHASED_COINS: { type: "purchased_coins" },
    PURCHASED_SUBSCRIPTION: { type: "purchased_subscription" },

    VISITED_PRICING_PAGE: { type: "visited_pricing_page" },
    CLICKED_LTPRO: { type: "clicked_LTPRO" }, //clicked on button
    CLICKED_LTPROPLUS: { type: "clicked_LTPROPLUS" },
    CLICKED_LTX: { type: "clicked_LTX" },
    CLICKED_LTMAX: { type: "clicked_LTMAX" },

    CLICKED_LTPRO_CARD: { type: "clicked_LTPRO_card" }, //clicked on card
    CLICKED_LTPROPLUS_CARD: { type: "clicked_LTPROPLUS_card" },
    CLICKED_LTX_CARD: { type: "clicked_LTX_card" },
    CLICKED_LTMAX_CARD: { type: "clicked_LTMAX_card" },

    REQUESTED_HELP: { type: "requested_help" }, //kholne pe hai
    CHECKED_ELIGIBILITY: { type: "checked_eligibility" },

    CLICKED_GENERAL: { type: "clicked_general" }, //pricing page's general buttons such as faqs etc

    COMPLETED_MSKILL: { type: "completed_mskill" },
    COMPLETED_SKILL: { type: "completed_skill" },

    COMPLETED_CHALLENGE: { type: "completed_challenge" },
    ACCEPTED_CHALLENGE: { type: "accepted_challenge" },

    REGISTERED_WEBINAR: { type: "registered_webinar" },

    APPLIED_JOB: { type: "applied_job" } //job



}

export const redirectUrls = ["referralsignup", "webapp2-collegereferral", "webapp-collegereferral", "collegereferral", "early-access-3-webapp", "early-access-webapp", "early-access"]

export const checklistActivities = [
    {
        type: "quiz_completion",
        checklistLabel: "Complete a Quiz",
        image: CompleteMskill,
    },
    {
        type: "signup",
        checklistLabel: "Sign Up",
        image: Signup
    },
    {
        type: "signin",
        checklistLabel: "Sign Up",
        image: Signup
    },
    {
        type: "lesson_started",
        checklistLabel: "Start A Course",
        image: CourseUnlocked,
    },
    // {
    //     type: "milestone",
    //     checklistLabel: "Course Unlocked for Free",
    //     image: CourseUnlocked,
    // },
    {
        type: "challenge_accepted",
        checklistLabel: "Start One Day Challenge",
        image: QuizComplete
    },
    {
        type: "challenge_completed",
        checklistLabel: "Complete Micro Skill in One Day",
        image: completemskil1day
    },
    // {
    //     type: "download_paid_certificate",
    //     checklistLabel: "Unlock Free Certificate",
    //     image: Certificate
    // },
    // {
    //     type: "download_free_certificate",
    //     checklistLabel: "Unlock Free Certificate",
    //     image: Certificate
    // },
]
export const DOMAIN_DEFAULT = [
    'Data Structure and Algorithm',
    'Digital Marketing Fundamentals',
    'Python Basic (English)',
    'Photoshop Basic',
    'Forex',
    'UI/UX Fundamentals for Beginners',
    'Business Intelligence',
    'Amazon Web Services Analytics',
    'MySQL',
    'Theory and Practical Cinematography',
  ];
  
  export const DOMAIN_PROGRAMMING = [
    'Data Structure and Algorithm',
    'Java Basic',
    'React JS',
    'Android App Development',
    'PostgreSQL',
    'HTML',
    'JavaScript Basic',
    'C Programming',
    'Django Basics',
    'PHP',
  ];
  
  export const DOMAIN_DIGITAL_MARKETING = [
    'Digital Marketing Fundamentals',
    'Social Media Marketing',
    'Search Engine Marketing',
    'Email Marketing',
    'Branding & Design Essentials',
    'CRM & Community Building',
    'Paid Ads and Paid Media',
    'Google Analytics',
    'Display Advertisements',
    'Remarketing & Growth Hacking',
  ];
  
  export const DOMAIN_DATA_SCIENCE_AND_ANALYTICS = [
    'Python Basic (English)',
    'Python Advanced (English)',
    'Machine Learning',
    'Deep Learning',
    'Tableau Basic',
    'Tableau Advanced',
    'Python Basic (Hindi)',
    'Python Advanced (Hindi)',
    'Power BI Basic',
    'Power BI Advanced',
  ];
  
  export const DOMAIN_DESIGN_ART_AND_TOOLS = [
    'Photoshop Basic',
    'Blender Advanced',
    'After Effects',
    'Illustrator',
    'AutoCAD',
    'GIMP',
    'Premier Pro',
    'Lightroom',
    'Motion Graphics Basic',
    'Graphic Designing - Concepts',
  ];
  
  export const DOMAIN_FINANCE_AND_INVESTMENTS = [
    'Forex',
    'Stock Market Advanced',
    'Tally Hindi',
    'Fundamentals of SAP',
    'Financial Accounting',
    'Accounting Documents',
    'Bank Controlling',
  ];
  
  export const DOMAIN_UI_UX = [
    'Figma',
    'UI/UX Fundamentals for Beginners',
    'Careers in UX Design',
    'Foundations of Design and Design Thinking Application',
    'Product/ UX Strategy',
    'Information Architecture',
    'Surveying Data through Card Sorting & Site Maps',
    'Task Flow & User Flow',
    'Wireframing, Prototyping, & Laws for UX',
    'Elements of UI Design',
    'Designer Developer Handoff',
  ];
  
  export const DOMAIN_LANGUAGES = [
    'Data Structure and Algorithm',
    'Digital Marketing Fundamentals',
    'Python Basic (English)',
    'Photoshop Basic',
    'Forex',
    'UI/UX Fundamentals for Beginners',
    'Business Intelligence',
    'Amazon Web Services Analytics',
    'MySQL',
    'Theory and Practical Cinematography',
  ];
  
  export const DOMAIN_BUSINESS_AND_MANAGEMENT = [
    'How To Freelance?',
    'Microsoft Word Basic',
    'Product Management',
    'Business Intelligence',
    'Microsoft Powerpoint Basic',
    'Microsoft Powerpoint Advanced',
    'Google Docs',
    'Microsoft Excel Basic',
    'Microsoft Excel Advanced',
    'Google Sheets',
  ];
  
  export const DOMAIN_CLOUD_COMPUTING = [
    'Oracle Cloud Core Infrastructure Basic Foundations',
    'Oracle Cloud Core Infrastructure Advanced Foundations',
    'Amazon Web Services Analytics',
    'Amazon Web Services Database',
    'Azure',
    'Docker Basic',
    'Docker Advanced',
    'Linux for DevOps Engineers in Hindi by TrainWithShubham',
    'Kubernetes',
  ];
  
  export const DOMAIN_OS_AND_DB = [
    'SQL Basic',
    'SQL Advanced',
    'MySQL',
    'Linux Basic',
    'Linux Advanced',
    'Shell Scripting',
    'Mongo DB',
    'Redis',
  ];
  
  export const DOMAIN_HARDWARE_AND_SECURITY = [
    'Arduino',
    'Hacking',
    'Cyber Security',
    'Data Structure and Algorithm',
    'Digital Marketing Fundamentals',
    'Python Basic (English)',
    'Photoshop Basic',
    'Forex',
    'UI/UX Fundamentals for Beginners',
    'Business Intelligence',
  ];
  
  export const DOMAIN_FILM_MAKING = [
    'Theory and Practical Cinematography',
    'Sparkling Art of Film Direction',
    'Film Financing and Distribution',
    'Film Advertising and Public Relations',
    'Film Production Design',
    'Film Theories and its Societal Impact',
    'Sound Production and Design',
    'Sound Designing on Set',
    'Film Editing',
    'Story, Scripting and Story Boarding',
  ];
  
  export const DOMAIN_DEVELOPMENT_TOOLS_NO_CODE = [
    'Git',
    'Salesforce App Builder and Administrator',
    'WordPress',
    'Jenkins',
    'Android Studio',
    'WIX',
    'Unreal Engine',
    'Joomla',
    'Jira',
    'Software Testing',
  ];
  
  export const DOMAIN_WEB_3 = [
    'Blockchain',
    'Digital Marketing Fundamentals',
    'Python Basic (English)',
    'Photoshop Basic',
    'Forex',
    'UI/UX Fundamentals for Beginners',
    'Business Intelligence',
    'Amazon Web Services Analytics',
    'MySQL',
    'Theory and Practical Cinematography',
  ];
  
  export const DOMAIN_MUSIC = [
    'Piano',
    'Guitar Basic',
    'Guitar Advanced',
    'Piano Crash Course',
    'Violin',
    'FL Studio Begginer Music Production',
    'FL Studio 20 - Music Production In FL Studio for Mac & PC',
    'FL Studio 12',
    'FL Studio 12 Music Making',
    'FL Studio Hardstyle Production Hard Dance Music Production',
  ];

export const OUR_LEARNERS_SECTION = [
    {
        studentName: "Yashika Zutshi",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/yashika_zutshi.webp?updatedAt=1690005372905',
        companyLogo: DuTimes,
        bgColor: "#74d3c3",
        label: "Interning at",
        desc: `After the course, I was able to get 2 Digital Marketing internships, one at DU Times and another at ManKiBaat. I not only got a stipend hike but also an opportunity to apply my newly gained knowledge practically and create content strategies! The course truly delivers perfect modules required to understand digital marketing!

Got 2 Internships, one at DU Times and another one at MaanKiBaat`,
    },
    {
        studentName: "Vinuthan Raj ",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/vinuthan_raj.webp?updatedAt=1690005371810',
        companyLogo: Company5,
        bgColor: "#FFC200",
        label: "Course Review",
        desc: `My experience with career ninja has been great. Learning from the experts is really insightful and the practical approach has helped me understand things in depth. I would totally recommend this to people who are willing to learn Digital Marketing

Practical Approach to Learning Appreciated!`,
    },
    {
        studentName: "Madhuri Dattagupta",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/madhuri.webp?updatedAt=1690005367852',
        companyLogo: Company6,
        bgColor: "#92F32F",
        label: "Interning at",
        desc: `If you are looking for a good digital marketing course, you need to check out Career Ninja! I came across CareerNinja on Instagram and immediately registered. They helped me find the perfect syllabus according to my requirements. I received 1:1 online mentorship sessions with industry experts and a live industry project. They also helped me polish my CV to apply for jobs.

Wholesome, Practical, Personalised Course!`,
    },
    {
        studentName: "Apeksha Jain",
        studentImage: "https://assets.learntube.ai/files/Optimized_What_learners_about_us/apeksha_jain.webp?updatedAt=1690005367954",
        companyLogo: Company7,
        bgColor: "#74d3c3",
        label: "Personal Achievement",
        desc: `I was able to start my own Instagram page and website and was able to increase page engagement. It has given me understanding of concepts, such as SEO, Google Analytics, SEO tools, SSM all of which have helped my growth. The course is very detailed and easy to understand, with videos as well as articles!! Highly recommend 

Started her own Instagram page and Website`,
    },
    {
        studentName: "Durbha Sri Hari",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/durbha.webp?updatedAt=1690005367972',
        companyLogo: Company1,
        bgColor: "#FFC200",
        label: "Working At",
        desc: `I was Unsure About Where to Start.The Mentors at CareerNinja Helped Me To Get My Confidence Back and Because of This I Happened To Clear The Interview of One of The Biggest Digital Marketing Agencies in The World, GroupM.`,
    },
    {
        studentName: "Priya Jagwani",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/1589788142105.webp?updatedAt=1690005367987',
        companyLogo: Company2,
        bgColor: "#92F32F",
        label: "Placed At",
        desc: `I had to crack an interview before even starting my sessions, the team helped me through that and I got my job! The unique customisation, 1:1 mentorship and the fees are a very attractive combination! Placed at BillEasy, a consumer tech company`,
    },
    {
        studentName: "Silviya Jasmin Golmes",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/file.webp?updatedAt=1690005368089',
        companyLogo: Company3,
        bgColor: "#74d3c3",
        label: "Personal Achievement",
        desc: `My goal towards Digital Marketing was building personal brand. With the Help Of CareerNinja’s Course, I Was not only Able To Increase Engagement On My Instagram but also Sell My Artwork By Applying Social Media Strategies. It is one of the best courses I came across!

70% Increase In Engagment on Personal Instagram`,
    },
    {
        studentName: "Aditya Taneja",
        studentImage: "https://assets.learntube.ai/files/Optimized_What_learners_about_us/aditya_taneja.webp?updatedAt=1690005367849",
        companyLogo: Company8,
        bgColor: "#FFC200",
        label: "Personal Achievement",
        desc: `With the CareerNinja course, at first, I cleared my Digital Marketing basics. The follow up mentorship sessions were very helpful to learn the practical applications of it! CareerNinja also gives an option of 1:1 soft-skills coaching which not only taught me networking and effective leadership but I also got exposed to key things like time-management. I am passionate about helping Startups build and scale their Online Presence and CareerNinja directly and positively impacted my career!

Direct, Postive Impact on Freelance Career`,
    },
    {
        studentName: "Sarosh Aadil",
        studentImage: 'https://assets.learntube.ai/files/Optimized_What_learners_about_us/sarosh_aadil.webp?updatedAt=1690005367996',
        companyLogo: Company10,
        bgColor: "#74d3c3",
        label: "Internship At",
        desc: `I opted for CareerNinja’s Premium Plan and trust me it's totally worth the money. My mentor, with his brilliant skills and knowledge, not only helped me develop my Digital Marketing skills but also build my CV. I cracked a Social Media Marketing Internship at Capsley, a Bangalore-based startup, right after completing the program. This course helped me to lay the strong foundation before I can start my career!

Cracked an Internship at Capsley, a Bangalore based agency`,
    },
];

export const validPaths = [
  '/onboarding/questions/1',
  '/onboarding/questions/2',
  '/onboarding/questions/3',
  '/onboarding/questions/4',
  '/onboarding/questions/5',
  '/onboarding/questions/6',
  '/onboarding/questions/7'
];

export const successStories = [
  {
      id: 1,
      name: 'Kishore V',
      description: "Having completed my MBA in Business Administration, my inclination towards the financial sector led me to a position in a cooperative bank. Seeking a transition to the tech field, a mutual friend recommended LearnTube as the ideal platform for upskilling and acquiring tech skills.\nThe courses, meticulously structured and easily comprehensible, facilitated my learning journey. Within a span of 3 weeks, I successfully completed around 7-8 micro-skills in UI/UX Design. The depth of the course videos and the inclusion of quizzes significantly enhanced my understanding and retention of the material.\nLearnTube's experienced mentors, who are domain experts, conducted weekly sessions, providing me with the opportunity to address any doubts or queries I encountered. I wholeheartedly endorse LearnTube to anyone seeking to upskill and navigate a career transition!",
      videoUrl: 'https://youtu.be/vVUpuvHWaz8',
      from: 'From Finance',
      to: 'Tech in 3 Weeks',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146.png?updatedAt=1706083679906',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(9).png?updatedAt=1706100044811'
  },
  {
      id: 2,
      name: 'Fahmida',
      description: "My substantial academic development, spanning from the initial year to the ultimate year, owes a considerable portion of its success to the remarkable support I received in upskilling through a platform I stumbled upon on Instagram, known as LearnTube. Delving into their courses, I made the strategic decision to specialize in digital marketing.\nThe LearnTube experience went beyond merely imparting new skills and securing verified certifications; it became a transformative force in bolstering my resume and offering invaluable interview preparation assistance. The comprehensive nature of the courses allowed me to navigate the intricacies of digital marketing with confidence and competence.",
      videoUrl: 'https://youtu.be/JfGX8-Z55EE',
      from: 'Fresher',
      to: 'A Digital Marketind Specialist',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(1).png?updatedAt=1706083773178',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205147.png?updatedAt=1706100149035'
  },
  {
      id: 3,
      name: 'Shubham Gaikwad',
      description: "As a Computer Engineering student, my aspiration was to explore the realm of Web Development. While I possessed some preliminary knowledge, delving into the courses offered by LearnTube unveiled the vastness of the field. Through LearnTube, I not only obtained certifications in HTML, Java, and CSS but also applied these acquired skills in a practical project. The experienced mentors at LearnTube played a pivotal role in providing guidance, imparting real-world knowledge that transcended the theoretical realm.\nThe exceptional team at LearnTube was consistently supportive, readily available whenever I required assistance. This collaborative environment enhanced my learning experience, fostering a sense of confidence and competence in the intricate domain of Web Development. LearnTube not only equipped me with certifications but also facilitated the practical application of skills, bridging the gap between theoretical understanding and real-world implementation.",
      videoUrl: 'https://youtu.be/zQbxAQESw8Y',
      from: 'Coputer Engineer',
      to: 'An expert Web Developer',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(2).png?updatedAt=1706083884308',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205148.png?updatedAt=1706100206471'
  },
  {
      id: 4,
      name: 'Aftab ahmed',
      description: "Despite having a masters in aerospace engineering I was always intrigued by the world of artificial intelligence as well as robotics. That's where LearnTube came in.\n I completed various courses on LearnTube related to AI such as data structures & algorithms, python, machine learning and deep learning. I love the fact that they have content from a whole range of tutors, and you can learn from the ones who best suit you.\nSomething I found very useful was the mentorship program, which ensured that I got valuable advice that sped up my preparation. LearnTube also helped me build valuable projects using cutting-edge technology and make me confident to face interviews, and I'm hopeful that I will get into my dream company.",
      videoUrl: 'https://youtu.be/nPFIEpK8NKE',
      from: 'Pivot from Aersopace engineering',
      to: 'AI',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(3).png?updatedAt=1706083986393',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205149.png?updatedAt=1706100257026'
  },
  {
      id: 5,
      name: 'Dinesh',
      description: "After my graduation, I was on the lookout for internships and full-time jobs when a friend told me about an app called LearnTube. I signed up and started learning various courses such as Computer Fundamentals and some programming languages. The courses were well structured and the videos explained the concepts in depth, which benefited me a lot in enhancing my skills.\nArmed with stronger and better skillsets, I landed an internship at Candere by Kalyan Jewellers with a great stipend. I kept gaining more skills on LearnTube along with my internship. Once my internship was over, I decided to turn my focus towards getting a full time job.\nI started learning some core skills such as Machine Learning and enhancing my CV and profile, all of which led me to crack an excellent job opportunity at Mirae Asset Capital Markets as a Software Developer, with a significant salary bump and great perks!",
      videoUrl: 'https://youtube.com/shorts/WU2okGs-fJE?feature=share',
      from: 'Graduate',
      to: 'Landing an internship at Kalyan Jewlers ',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(4).png?updatedAt=1706084058078',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205150.png?updatedAt=1706100314081'
  },
  {
      id: 6,
      name: 'Darshan Deshmukh',
      description: "Enrolling in LearnTube initiated my exploration of various Python courses, with a focus on Modules and Packages. Completing these courses significantly enhanced my understanding of Python and its crucial role in data analytics, vital for my ongoing pursuits in this field.\nAddressing challenges or unclear concepts during the learning process became effortless by consulting the experienced mentors on LearnTube. Their guidance played a key role in fortifying my understanding and strengthening foundational concepts.\nAn exceptional feature of these courses is their cost-free nature, ensuring access to valuable learning resources without financial burden. This not only fosters a conducive learning environment but also democratizes education, providing high-quality Python courses to learners without monetary constraints. LearnTube has truly become an invaluable asset in my journey to expertise in Python and data analytics.",
      videoUrl: 'https://youtube.com/shorts/iJxXNE5DsVM?feature=share',
      from: 'Novice',
      to: 'An Expert Data Analyst',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(5).png?updatedAt=1706084101420',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205151.png?updatedAt=1706100362879'
  },
  {
      id: 7,
      name: 'Ribhu',
      description: "Being a freelancer, I knew that despite having a Masters degree in Mass Communication, I needed to keep updating my skills to have a competitive edge in my career. I started learning Search Engine Marketing on LearnTube to understand the field of SEM in depth and Marketing as a whole and enhance my knowledge.\nThe best part about LearnTube is that they support you through every step of your upskilling journey and help you analyze your progress from start to end and provide insightful tips to boost your learning curve.\nAfter finishing the SEM courses on LearnTube, I have a much deeper understanding about the subject. I am confident in demonstrating my SEM skills to my clients and in the process even gained new clients!",
      videoUrl: 'https://youtu.be/pKkerknQF5k',
      from: 'Passive freelancing',
      to: 'Landing countless clients',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(6).png?updatedAt=1706084153970',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205152.png?updatedAt=1706100433715'
  },
  {
      id: 9,
      name: 'Sree Varsha',
      description: "Being a computer science and engineering I was always intrigued by the world of Full stack development . That's where LearnTube came in.\nI completed various courses on LearnTube related to Full Stack Development such as data structures & algorithms, Front end development (HTML, CSS, JS and REACT JS) , Backend (MERN) and much more. I love the fact that they have content from a whole range of tutors, and you can learn from the ones who best suit you.\nSomething I found very useful was the mentorship program, which ensured that I got valuable advice that sped up my preparation. LearnTube also helped me build valuable projects using cutting-edge technology and make me confident to face interviews, and I'm hopeful that I will get into my dream company.",
      videoUrl: 'https://youtu.be/3vFEJQarDjg',
      from: 'Computer Science Engineer',
      to: 'A Full Stack Developer',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(7).png?updatedAt=1706084200717',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205153.png?updatedAt=1706100491936'
  },
  {
      id: 10,
      name: 'Rupa Shree',
      description: "Earning five LearnTube certifications in a month marked the start of my academic journey. The WhatsApp bot amazed me, enabling seamless learning on the go, even amid travel or work. LearnTube's organized courses, with regular quizzes, fortified my understanding and ensured concept retention, boosting confidence in my PGDM studies.\nLearnTube's versatile approach, integrating the WhatsApp bot, made education flexible. The structured curriculum, with interactive quizzes, vitalized my knowledge for PGDM challenges. LearnTube's commitment to enhancing learning was evident, offering a valuable resource that significantly enriched my academic pursuits.",
      videoUrl: 'https://youtu.be/KvygfsHoUUE',
      from: 'Went from achieveing 5 Certificates a month',
      to: 'Aceing her PGDM studies ',
      thumbNail: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205146%20(8).png?updatedAt=1706084293864',
      thumbNail2: 'https://assets.learntube.ai/files/Post%20Payment/Rectangle%205154.png?updatedAt=1706100529885'
  },
]

export default Constants;
