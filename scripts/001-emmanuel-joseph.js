// const resumeButton = document.querySelector('.btn-resume');
// const mainResume = document.querySelector('.js-main-resume');
// const home = document.querySelector('#home');

// resumeButton.addEventListener('click', () => {
//     mainResume.innerHTML = resume;
// });

// let resume = `
//     <div class="resume-body">
//       <div class="section-1">
//         <h1>Emmanuel Joseph</h1>
//         <p>+234-703-241-1695 • dev.emmanuejoseph@gmail.com • Portfolio: ejhub.dev • @github</p>
//         <p>Amechi Rd, Gariki, Enugu 400108, Enugu</p>
//       </div>
//       <div class="section2">
//         <h3>FRONTEND DEVELOPER</h3>
//         <p>
//           Frontend Developer with hands-on experience building responsive, user-friendly websites and Web3
//           community platforms. Skilled in React, JavaScript, and modern frontend tools. Strong problem-solving and
//           communication abilities, with a proven ability to blend technical expertise and community growth strategies
//           to deliver impactful digital products.
//         </p>
//       </div>
//       <div class="section3">
//         <h3>KEY COMPETENCIES</h3>
//         <div>
//           <p>
//             Languages & Frameworks: HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS
//           </p>
//           <p>
//             Tools & Platforms: Git, GitHub, VS Code, SEO basics
//           </p>
//           <p>
//             Other Skills: Responsive design, API integration, UI optimization, Community Management
//           </p>
//         </div>
//       </div>
//       <div class="section4">
//         <h3 class="sec-head">PROFESSIONAL EXPERIENCE</h3>
//         <div>
//           <h3 class="sec"><span> Hot-Sui website development</span> <span>Jun 2025</span></h3>
//           <h3>Web Development</h3>
//           <p>
//             Designed and developed a responsive website for Hot-Sui using React & Tailwind CSS. <br> Implemented SEO best practices to boost visibility. <br> Created and managed all technical & marketing copy for authenticity.
//           </p>
//         </div>
//         <div>
//           <h3 class="sec"><span>Rise Of Trash</span> <span>Jan 2025</span></h3>
//           <h3>Web Development</h3>
//           <p>
//             Built website with HTML, CSS, JavaScript from provided designs. <br> Made site mobile responsive and SEO-friendly. <br> Enhanced accessibility for wider audience reach.
//           </p>
//         </div>
//         <div>
//           <h3 class="sec"><span>Rich CTO</span> <span>July 2024 - Aug 2025</span></h3>
//           <h3>Community Mod & Raid Leader</h3>
//           <p>
//             Managed online community engagement, ensuring safety and scam prevention. <br> Led growth tactics to increase project visibility on X (Twitter). <br> Boosted community-driven engagement rates and algorithm reach.
//           </p>
//         </div>
//       </div>
//       <div class="section5">
//         <div class="sec-left">
//           <h3>EDUCATION & CERTIFICATIONS</h3>
//           <div>
//             <h3>Bachelor of Computer Science</h3>
//             <p>Majors: Analytics and Problem-solving <br> IMT Enugu (Affiliate of UNN)</p>
//           </div>
//           <div>
//             <h3>Graduate Software Engineer Certification</h3>
//             <p>ALX Africa</p>
//           </div>
//           <div>
//             <h3>Technical Writing Course</h3>
//             <p>Skillshare</p>
//           </div>
//         </div>
//         <div class="sec-right">
//           <h3>EXTRACURRICULAR ACTIVITIES</h3>
//           <div>
//             <h3>Enugu Campus Hackathon</h3>
//             <p>Institute of Management and Technology (IMT)</p>
//           </div>
//           <div>
//             <h3>Community Volunteer</h3>
//             <p>Student Tech Leader</p>
//           </div>
//         </div>
//       </div>
//     </div>
// `;



// Contact form: open user's default email client with prefilled subject and body
document.addEventListener('DOMContentLoaded', () => {
	const sendBtn = document.querySelector('.js-contact-button');
	const emailInput = document.getElementById('contact-email');
	const subjectInput = document.getElementById('contact-subject');
	const messageInput = document.getElementById('contact-message');

	if (!sendBtn) return;

	sendBtn.addEventListener('click', () => {
		const ownerEmail = 'dev.emmanueljoseph@gmail.com';
		const visitor = emailInput ? emailInput.value.trim() : '';
		const subject = subjectInput && subjectInput.value.trim() ? subjectInput.value.trim() : 'Project enquiries';
		const message = messageInput && messageInput.value.trim() ? messageInput.value.trim() : 'Tell me about your project.';

		// Build a friendly body that includes the visitor email (if provided)
		let body = message;
		body += '\n\n';
		if (visitor) body += `From: ${visitor}\n`;
		body += '\n--\nThis message was prepared from the portfolio contact form.';

		const mailto = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

		// Open the user's email client
		window.location.href = mailto;
	});
});


