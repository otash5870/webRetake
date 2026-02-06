const courses = [
    {
        id: 1,
        title: "Full-Stack Web Development",
        instructor: "Dr. Sarah Mitchell",
        instructorRole: "Full-Stack Development & Web Technologies",
        instructorBio: "Dr. Mitchell has over 15 years of experience in web development and software engineering. She has worked with Fortune 500 companies and holds a PhD in Computer Science. Her passion is teaching modern web technologies and helping students build real-world applications.",
        instructorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
        time: "6:00 PM - 9:00 PM",
        day: "Mon & Wed",
        category: "it",
        level: "Beginner",
        duration: "12 weeks",
        format: "online",
        price: "$1,499",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
        description: "Master modern web development with React, Node.js, and databases.",
        longDescription: "This comprehensive program covers everything you need to become a full-stack web developer. Learn front-end technologies like HTML, CSS, JavaScript, and React, along with back-end development using Node.js, Express, and databases. Build real-world projects and create a portfolio that showcases your skills.",
        outcomes: [
            "Build responsive websites using HTML, CSS, and JavaScript",
            "Create dynamic web applications with React",
            "Develop server-side applications with Node.js and Express",
            "Design and implement databases with SQL and MongoDB",
            "Deploy applications to production environments",
            "Follow modern development best practices and workflows"
        ]
    },
    // Adding short descriptions and IDs for others (simplified for brevity but functional)
    { id: 2, title: "Data Science & Analytics", instructor: "Jane Smith", time: "11:30 - 1:30", day: "Mon & Wed", category: "it", level: "Intermediate", duration: "16 weeks", format: "hybrid", price: "$1,799", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600", description: "Learn data analysis, visualization, and machine learning with Python.", longDescription: "Deep dive into the world of data. Learn how to process large datasets, visualize trends, and build predictive models using industry-standard tools.", outcomes: ["Python for Data Science", "PowerBI & Tableau", "Machine Learning Basics"] },
    { id: 3, title: "Cybersecurity Fundamentals", instructor: "Alex Johnson", time: "2:00 - 4:00", day: "Tue & Thu", category: "it", level: "Intermediate", duration: "10 weeks", format: "on-campus", price: "$1,299", image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=600", description: "Protect systems and networks from cyber threats and attacks.", longDescription: "Essential knowledge for protecting digital assets. Covering network security, cryptography, and risk management.", outcomes: ["Ethical Hacking", "Network Security", "Compliance"] },
    { id: 4, title: "Digital Marketing Strategy", instructor: "Sarah Wilson", time: "9:00 - 11:00", day: "Tue & Thu", category: "business", level: "Beginner", duration: "8 weeks", format: "online", price: "$999", image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=600", description: "Master SEO, social media, content marketing, and analytics.", longDescription: "Grow businesses in the digital age. Learn how to reach customers effectively through search engines and social platforms.", outcomes: ["SEO/SEM", "Content Strategy", "Social Media Ads"] },
    { id: 5, title: "Project Management Professional", instructor: "Michael Brown", time: "11:30 - 1:30", day: "Mon & Wed", category: "business", level: "Intermediate", duration: "12 weeks", format: "hybrid", price: "$1,399", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600", description: "Learn Agile, Scrum, and traditional project management methodologies.", longDescription: "Master the art of delivering projects on time and within budget. This course prepares you for PMP certification.", outcomes: ["Agile/Scrum", "Risk Management", "Budgeting"] },
    { id: 6, title: "Financial Analysis & Modeling", instructor: "Elena Rodriguez", time: "9:00 - 11:00", day: "Mon & Wed", category: "business", level: "Intermediate", duration: "10 weeks", format: "online", price: "$1,199", image: "https://images.unsplash.com/photo-1454165833767-02a698d233c4?auto=format&fit=crop&q=80&w=600", description: "Excel in financial planning, forecasting, and investment analysis.", longDescription: "Advanced Excel techniques for financial professionals. Build complex models and perform accurate forecasts.", outcomes: ["Excel Mastery", "Forecasting", "Valuation"] },
    { id: 7, title: "Spanish for Beginners", instructor: "Carlos Garcia", time: "16:30 - 18:30", day: "Tue & Thu", category: "languages", level: "Beginner", duration: "10 weeks", format: "online", price: "$799", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=600", description: "Start your journey into the Spanish language and culture.", longDescription: "Communicative Spanish for beginners. Focus on daily conversations and basic grammar.", outcomes: ["Basic Greeting", "Present Tense", "Travel Vocabulary"] },
    { id: 8, title: "Graphic Design Masterclass", instructor: "Emily Davis", time: "14:00 - 16:00", day: "Tue & Thu", category: "design", level: "Intermediate", duration: "14 weeks", format: "on-campus", price: "$1,599", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600", description: "From typography to advanced vector illustration.", longDescription: "Become a versatile designer. Master Adobe Creative Suite and design principles.", outcomes: ["Photoshop", "Illustrator", "Branding"] },
    { id: 9, title: "Cloud Architecture", instructor: "Robert White", time: "11:30 - 13:30", day: "Tue & Thu", category: "it", level: "Advanced", duration: "20 weeks", format: "on-campus", price: "$2,499", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600", description: "Build scalable and secure systems in the cloud.", longDescription: "Advanced cloud solutions using AWS and Azure. Design highly available systems.", outcomes: ["AWS/Azure", "Serverless", "Security"] },
    { id: 10, title: "English Literature", instructor: "Emily Davis", time: "09:00 - 11:00", day: "Tue & Thu", category: "languages", level: "Intermediate", duration: "12 weeks", format: "online", price: "$699", image: "https://images.unsplash.com/photo-1491843351663-f924642d7164?auto=format&fit=crop&q=80&w=600", description: "Exploring classic and contemporary English works.", longDescription: "A deep dive into literary analysis and history.", outcomes: ["Shakespere", "Modernism", "Critique"] },
    { id: 11, title: "Product Management", instructor: "Steven Chen", time: "16:30 - 18:30", day: "Mon & Wed", category: "business", level: "Intermediate", duration: "16 weeks", format: "online", price: "$1,899", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600", description: "The lifecycle of a product from idea to launch.", longDescription: "Bridge the gap between business, design, and engineering.", outcomes: ["Product Roadmap", "User Research", "MVP Development"] },
    { id: 12, title: "Mobile App Development", instructor: "Lisa Wang", time: "14:00 - 16:00", day: "Tue & Thu", category: "it", level: "Intermediate", duration: "14 weeks", format: "hybrid", price: "$1,699", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600", description: "Build native and cross-platform mobile applications.", longDescription: "React Native and Flutter development for iOS and Android.", outcomes: ["React Native", "Firebase", "App Store Publishing"] }
];

let activeFilters = {
    category: 'all',
    format: 'all'
};

const courseContainer = document.getElementById('course-container');
const courseGridContainer = document.getElementById('course-grid-container');
const courseCountLabel = document.getElementById('course-count');
const courseCountLabelGrid = document.getElementById('course-count-grid');

function renderCourses() {
    const filteredCourses = courses.filter(course => {
        const categoryMatch = activeFilters.category === 'all' || course.category === activeFilters.category;
        const formatMatch = activeFilters.format === 'all' || course.format === activeFilters.format;
        return categoryMatch && formatMatch;
    });

    if (courseCountLabel) courseCountLabel.textContent = filteredCourses.length;
    if (courseCountLabelGrid) courseCountLabelGrid.textContent = filteredCourses.length;

    // Handle Schedule Page (List view grouped by day)
    if (courseContainer) {
        courseContainer.innerHTML = '';
        if (filteredCourses.length === 0) {
            courseContainer.innerHTML = '<p class="no-results">No courses found matching your criteria.</p>';
        } else {
            const groups = filteredCourses.reduce((acc, course) => {
                if (!acc[course.day]) acc[course.day] = [];
                acc[course.day].push(course);
                return acc;
            }, {});

            Object.entries(groups).forEach(([day, items]) => {
                const dayGroup = document.createElement('div');
                dayGroup.className = 'day-group';
                dayGroup.innerHTML = `
                    <div class="day-header">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <h2>${day}</h2>
                    </div>
                    <div class="course-items">
                        ${items.map(course => `
                            <div class="course-card">
                                <div class="course-time">${course.time}</div>
                                <div class="course-info">
                                    <h3>${course.title}</h3>
                                    <p class="course-instructor">with ${course.instructor}</p>
                                </div>
                                <div class="course-badges">
                                    <span class="badge">${course.category.toUpperCase()}</span>
                                    <span class="badge format-${course.format === 'on-campus' ? 'campus' : course.format}">${course.format.replace('-', ' ')}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
                courseContainer.appendChild(dayGroup);
            });
        }
    }

    // Handle Courses Page (Grid view)
    if (courseGridContainer) {
        courseGridContainer.innerHTML = '';
        if (filteredCourses.length === 0) {
            courseGridContainer.innerHTML = '<p class="no-results">No courses found matching your criteria.</p>';
        } else {
            const grid = document.createElement('div');
            grid.className = 'course-grid';
            grid.innerHTML = filteredCourses.map(course => `
                <div class="course-card-v2">
                    <div class="card-v2-header">
                        <div class="category-icon-small ${course.category}">
                            ${course.category === 'it' ? 'IT' : course.category.charAt(0).toUpperCase() + course.category.slice(1)}
                        </div>
                        <div class="level-badge">${course.level}</div>
                    </div>
                    <div class="card-v2-body">
                        <h3>${course.title}</h3>
                        <p class="description">${course.description}</p>
                        <div class="meta">
                            <div class="meta-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                <span>${course.duration}</span>
                            </div>
                            <div class="meta-item">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                <span>${course.format.charAt(0).toUpperCase() + course.format.slice(1).replace('-', ' ')}</span>
                            </div>
                        </div>
                    </div>
                    <div class="card-v2-footer">
                        <span class="price">${course.price}</span>
                        <a href="course-details.html?id=${course.id}" class="view-details">View Details &rarr;</a>
                    </div>
                </div>
            `).join('');
            courseGridContainer.appendChild(grid);
        }
    }
}

function renderCourseDetails() {
    const detailsPage = document.getElementById('course-details-page');
    if (!detailsPage) return;

    const params = new URLSearchParams(window.location.search);
    const courseId = parseInt(params.get('id'));

    if (!courseId) {
        detailsPage.innerHTML = '<div class="container"><p>Course not found.</p></div>';
        return;
    }

    const course = courses.find(c => c.id === courseId);

    if (!course) {
        detailsPage.innerHTML = '<div class="container"><p>Course not found.</p></div>';
        return;
    }

    // Populate Hero
    document.getElementById('details-title').textContent = course.title;
    document.getElementById('details-short-desc').textContent = course.description;

    const badgesContainer = document.getElementById('details-badges');
    badgesContainer.innerHTML = `
        <span class="badge-v2 category-badge">${course.category.toUpperCase()}</span>
        <span class="badge-v2 level-badge-v2">${course.level}</span>
    `;

    const metaBar = document.getElementById('details-meta-bar');
    metaBar.innerHTML = `
        <div class="meta-item-v2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <span>${course.duration}</span>
        </div>
        <div class="meta-item-v2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>${course.format.charAt(0).toUpperCase() + course.format.slice(1).replace('-', ' ')}</span>
        </div>
        <div class="meta-item-v2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>${course.level} Level</span>
        </div>
        <div class="meta-item-v2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            <span>${course.day}, ${course.time}</span>
        </div>
    `;

    // Populate Overview
    document.getElementById('details-long-desc').textContent = course.longDescription || course.description;

    // Populate Outcomes
    const outcomesList = document.getElementById('details-outcomes');
    if (course.outcomes) {
        outcomesList.innerHTML = course.outcomes.map(outcome => `
            <li>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${outcome}</span>
            </li>
        `).join('');
    }

    // Populate Schedule
    document.getElementById('details-schedule-days').textContent = course.day;
    document.getElementById('details-schedule-time').textContent = course.time;
    document.getElementById('details-schedule-duration').textContent = course.duration;

    // Populate Instructor
    document.getElementById('details-instructor-name').textContent = course.instructor;
    document.getElementById('details-instructor-role').textContent = course.instructorRole || "Lead Instructor";
    document.getElementById('details-instructor-bio').textContent = course.instructorBio || "No bio available.";
    document.getElementById('details-instructor-img').src = course.instructorImg || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200";
    document.getElementById('details-instructor-img').alt = course.instructor;

    // Populate Sidebar
    document.getElementById('details-price').textContent = course.price;
    document.getElementById('sidebar-duration').textContent = course.duration;
    document.getElementById('sidebar-format').textContent = course.format.charAt(0).toUpperCase() + course.format.slice(1).replace('-', ' ');
    document.getElementById('sidebar-level').textContent = course.level;
    document.getElementById('sidebar-category').textContent = course.category.toUpperCase();
}

// Event Listeners for Schedule Page
// ... (previous listeners)

const tutors = [
    {
        id: 1,
        name: "Dr. Sarah Mitchell",
        role: "Full-Stack Development & Web Technologies",
        bio: "Dr. Mitchell has over 15 years of experience in web development and software engineering. She has worked with Fortune 500 companies and holds a PhD in Computer Science. Her passion is teaching modern web technologies and helping students build real-world applications.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Full-Stack Web Development", "Mobile App Development"]
    },
    {
        id: 2,
        name: "Prof. Michael Chen",
        role: "Data Science & Machine Learning",
        bio: "Professor Chen is a renowned data scientist with expertise in machine learning and artificial intelligence. He has published numerous research papers and worked on groundbreaking AI projects for global tech leaders.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Data Science & Analytics", "Cloud Architecture"]
    },
    {
        id: 3,
        name: "Jennifer Rodriguez",
        role: "UX/UI Design & User Research",
        bio: "Jennifer is a senior UX designer with 12 years of experience designing for major tech companies. She specializes in user-centered design and has led design teams for mobile and web applications worldwide.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["UX/UI Design Bootcamp", "Graphic Design Masterclass"]
    },
    {
        id: 4,
        name: "Lisa Anderson",
        role: "Financial Analysis & Corporate Finance",
        bio: "Lisa is a CFA charterholder with extensive experience in investment banking and corporate finance. She has advised on multi-million dollar transactions and brings real-world financial modeling expertise to her students.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Financial Analysis & Modeling", "Digital Marketing Strategy"]
    },
    {
        id: 5,
        name: "Carlos Martinez",
        role: "Graphic Design & Visual Communication",
        bio: "Carlos is an award-winning graphic designer with a passion for typography and branding. He has created visual identities for numerous global brands and his work has been featured in international design publications.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Graphic Design Essentials", "UX/UI Design Bootcamp"]
    },
    {
        id: 6,
        name: "Emma Watson",
        role: "English Language & Business Communication",
        bio: "Emma is a certified English language instructor with expertise in business English and professional communication. She has taught executives and professionals from around the world and specializes in helping students improve their speaking skills.",
        image: "https://images.unsplash.com/photo-1544717297-f9ef7ff39268?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["English for Professionals", "Spanish for Beginners"]
    },
    {
        id: 7,
        name: "Robert White",
        role: "Cloud Infrastructure Architect",
        bio: "Robert is a cloud solutions architect with a decade of experience in AWS and Azure. He helps organizations transition to the cloud using secure and scalable architectures. His courses focus on hands-on deployment and automation.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Cloud Architecture", "Cybersecurity Fundamentals"]
    },
    {
        id: 8,
        name: "Alex Johnson",
        role: "Lead Cybersecurity Analyst",
        bio: "Alex is a cybersecurity expert specializing in network defense and ethical hacking. With over 8 years in the field, he provides practical insights into protecting digital assets from evolving cyber threats.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Cybersecurity Fundamentals", "Cloud Architecture"]
    },
    {
        id: 9,
        name: "Sarah Wilson",
        role: "Digital Marketing Director",
        bio: "Sarah is a digital marketing veteran who has led award-winning campaigns for global retail brands. She teaches students how to master SEO, social media algorithms, and data-driven marketing strategies.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Digital Marketing Strategy", "Project Management Professional"]
    },
    {
        id: 10,
        name: "Michael Brown",
        role: "Senior Project Manager (PMP)",
        bio: "Michael is a certified PMP with extensive experience in leading cross-functional teams for construction and software projects. He specializes in Agile methodologies and risk management.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Project Management Professional", "Digital Marketing Strategy"]
    },
    {
        id: 11,
        name: "Elena Rodriguez",
        role: "Senior Financial Analyst",
        bio: "Elena is a finance professional with a background in private equity and corporate valuation. She teaches advanced Excel modeling and financial forecasting to help students excel in the finance industry.",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
        taughtCourses: ["Financial Analysis & Modeling", "Project Management Professional"]
    }
];

function renderTutors() {
    const tutorGrid = document.getElementById('tutor-grid-container');
    const tutorCountLabel = document.getElementById('tutor-total-count');

    if (tutorCountLabel) tutorCountLabel.textContent = tutors.length;

    if (tutorGrid) {
        tutorGrid.innerHTML = tutors.map(tutor => `
            <article class="tutor-card-v3">
                <div class="tutor-img-v3">
                    <img src="${tutor.image}" alt="${tutor.name}">
                </div>
                <div class="tutor-info-v3">
                    <h3>${tutor.name}</h3>
                    <p class="tutor-role-v3">${tutor.role}</p>
                    <p class="tutor-bio-v3">${tutor.bio}</p>
                    
                    <div class="tutor-courses-v3">
                        <div class="courses-label-v3">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"></path><path d="M6 12.5V16a6 3 0 0012 0v-3.5"></path></svg>
                            Courses:
                        </div>
                        <div class="course-tags-v3">
                            ${tutor.taughtCourses.map(course => `<span class="course-tag">${course}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
    }
}

// Initial render
renderCourses();
renderCourseDetails();
renderTutors();
