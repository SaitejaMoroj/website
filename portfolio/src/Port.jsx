import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Code, Database, Cloud, Award, Briefcase, GraduationCap, ChevronDown, Menu, X, ExternalLink, Terminal, Cpu, Server } from 'lucide-react';

function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    'Backend & Frameworks': [
      { name: 'Java/J2EE', level: 90, icon: '☕' },
      { name: 'Spring Boot', level: 85, icon: '🍃' },
      { name: 'RESTful APIs', level: 88, icon: '🔌' },
      { name: 'JDBC', level: 82, icon: '🔗' }
    ],
    'Databases': [
      { name: 'MySQL', level: 85, icon: '🐬' },
      { name: 'PostgreSQL', level: 80, icon: '🐘' },
      { name: 'Oracle', level: 78, icon: '🔴' },
      { name: 'MS SQL Server', level: 75, icon: '💾' }
    ],
    'Testing & Automation': [
      { name: 'JUnit', level: 88, icon: '✅' },
      { name: 'Selenium', level: 75, icon: '🤖' },
      { name: 'Test Case Design', level: 90, icon: '📋' },
      { name: 'CI/CD', level: 80, icon: '⚙️' }
    ],
    'Frontend': [
      { name: 'HTML/CSS', level: 85, icon: '🎨' },
      { name: 'JavaScript', level: 82, icon: '⚡' },
      { name: 'React', level: 78, icon: '⚛️' }
    ],
    'Cloud & DevOps': [
      { name: 'AWS (EC2, S3)', level: 75, icon: '☁️' },
      { name: 'GCP', level: 65, icon: '🌩️' },
      { name: 'Git/SVN', level: 88, icon: '🔀' },
      { name: 'Apache Tomcat', level: 80, icon: '🐱' }
    ]
  };

  const projects = [
    {
      title: 'Automation Test Framework',
      type: 'Academic Project',
      tech: ['Java', 'JUnit', 'Git', 'MySQL', 'AWS EC2'],
      description: 'Built a modular automation test framework with full test coverage, SQL-based assertions, and cloud deployment.',
      highlights: [
        'Designed functional & regression test cases',
        'Integrated MySQL checks in test execution',
        'Deployed on AWS EC2 for real-time testing'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Web Application Testing Module',
      type: 'Academic Project',
      tech: ['Spring Boot', 'Oracle', 'Selenium', 'Java'],
      description: 'Conducted comprehensive testing for Spring Boot application with SQL transaction validation.',
      highlights: [
        'Functional, integration & regression testing',
        'Reduced production defects significantly',
        'Validated SQL transactions between UI and DB'
      ],
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  const experience = {
    company: 'ChangePay',
    role: 'Software Developer Intern',
    location: 'Bangalore / Remote',
    period: 'May 2024 – Aug 2024',
    achievements: [
      'Developed predictive models with 85% accuracy using Python and Scikit-learn',
      'Designed modular, object-oriented pipelines with Git version control',
      'Collaborated on API integrations and automation workflows'
    ]
  };

  const certifications = [
    { name: 'Oracle Certified Java Programmer (OCJP)', org: 'Oracle', year: '2024', icon: '☕' },
    { name: 'Software Testing & Automation Specialization', org: 'Coursera', year: '2024', icon: '🎓' },
    { name: 'Git and Version Control Professional', org: 'LinkedIn Learning', year: '2024', icon: '🔀' },
    { name: 'Database Design & SQL for Test Engineers', org: 'Udemy', year: '2024', icon: '💾' },
    { name: 'AWS Cloud Practitioner Essentials', org: 'Amazon Web Services', year: '2024', icon: '☁️' }
  ];

  return React.createElement(
    'div',
    { className: 'min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white' },
    
    React.createElement(
      'nav',
      { className: `fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}` },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto px-6 py-4' },
        React.createElement(
          'div',
          { className: 'flex justify-between items-center' },
          React.createElement(
            'div',
            { className: 'text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent' },
            'Portfolio'
          ),
          React.createElement(
            'div',
            { className: 'hidden md:flex gap-8' },
            ['Home', 'Skills', 'Projects', 'Experience', 'Certifications', 'Contact'].map((item) =>
              React.createElement(
                'button',
                {
                  key: item,
                  onClick: () => setActiveSection(item.toLowerCase()),
                  className: 'hover:text-cyan-400 transition-colors duration-300 relative group'
                },
                item,
                React.createElement('span', { className: 'absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300' })
              )
            )
          ),
          React.createElement(
            'button',
            { className: 'md:hidden', onClick: () => setIsMenuOpen(!isMenuOpen) },
            isMenuOpen ? React.createElement(X, null) : React.createElement(Menu, null)
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'min-h-screen flex items-center justify-center px-6 pt-20' },
      React.createElement(
        'div',
        { className: 'max-w-6xl mx-auto text-center' },
        React.createElement(
          'div',
          { className: 'mb-8 inline-block' },
          React.createElement(
            'div',
            { className: 'w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 p-1 animate-pulse' },
            React.createElement('img', {
              src: 'https://ui-avatars.com/api/?name=Saiteja+Chary&size=200&background=06b6d4&color=fff&bold=true',
              alt: 'Saiteja Chary Moroju',
              className: 'w-full h-full rounded-full object-cover'
            })
          )
        ),
        React.createElement(
          'h1',
          { className: 'text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-fade-in' },
          'Saiteja Chary Moroju'
        ),
        React.createElement(
          'p',
          { className: 'text-2xl md:text-3xl text-gray-300 mb-6' },
          'Full-Stack Developer & QA Automation Engineer'
        ),
        React.createElement(
          'p',
          { className: 'text-lg text-gray-400 max-w-3xl mx-auto mb-8' },
          'Computer Science graduate specializing in Java/Spring Boot development, automation testing, and cloud technologies. Passionate about building robust, scalable applications with comprehensive quality assurance.'
        ),
        React.createElement(
          'div',
          { className: 'flex flex-wrap justify-center gap-4 mb-12' },
          React.createElement(
            'a',
            { href: 'https://github.com/SaitejaMoroj', target: '_blank', rel: 'noopener noreferrer', className: 'flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105' },
            React.createElement(Github, { size: 20 }),
            ' GitHub'
          ),
          React.createElement(
            'a',
            { href: 'https://linkedin.com/in/moroju-saiteja-chary-26a0b1246', target: '_blank', rel: 'noopener noreferrer', className: 'flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105' },
            React.createElement(Linkedin, { size: 20 }),
            ' LinkedIn'
          ),
          React.createElement(
            'a',
            { href: 'https://leetcode.com/u/code_for_you/', target: '_blank', rel: 'noopener noreferrer', className: 'flex items-center gap-2 bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105' },
            React.createElement(Code, { size: 20 }),
            ' LeetCode'
          ),
          React.createElement(
            'a',
            { href: 'mailto:saitejacharymoroju@gmail.com', className: 'flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105' },
            React.createElement(Mail, { size: 20 }),
            ' Email Me'
          )
        ),
        React.createElement(
          'div',
          { className: 'flex flex-wrap justify-center gap-6 text-sm text-gray-400' },
          React.createElement(
            'div',
            { className: 'flex items-center gap-2' },
            React.createElement(MapPin, { size: 16 }),
            ' Warangal, Telangana'
          ),
          React.createElement(
            'div',
            { className: 'flex items-center gap-2' },
            React.createElement(Phone, { size: 16 }),
            ' +91-7993016556'
          )
        ),
        React.createElement(
          'div',
          { className: 'mt-16 animate-bounce' },
          React.createElement(ChevronDown, { size: 32, className: 'mx-auto text-cyan-400' })
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent' },
          'Technical Skills'
        ),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' },
          Object.entries(skills).map(([category, items]) =>
            React.createElement(
              'div',
              { key: category, className: 'bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300' },
              React.createElement('h3', { className: 'text-xl font-bold mb-6 text-cyan-400' }, category),
              React.createElement(
                'div',
                { className: 'space-y-4' },
                items.map((skill) =>
                  React.createElement(
                    'div',
                    { key: skill.name },
                    React.createElement(
                      'div',
                      { className: 'flex justify-between mb-2' },
                      React.createElement(
                        'span',
                        { className: 'flex items-center gap-2' },
                        React.createElement('span', { className: 'text-xl' }, skill.icon),
                        skill.name
                      ),
                      React.createElement('span', { className: 'text-cyan-400 font-semibold' }, skill.level + '%')
                    ),
                    React.createElement(
                      'div',
                      { className: 'h-2 bg-slate-700 rounded-full overflow-hidden' },
                      React.createElement('div', {
                        className: 'h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full',
                        style: { width: skill.level + '%' }
                      })
                    )
                  )
                )
              )
            )
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6 bg-slate-900/50' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent' },
          'Featured Projects'
        ),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-2 gap-8' },
          projects.map((project, idx) =>
            React.createElement(
              'div',
              { key: idx, className: 'group relative bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105' },
              React.createElement('div', { className: `absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300` }),
              React.createElement(
                'div',
                { className: 'relative z-10' },
                React.createElement(
                  'div',
                  { className: 'flex justify-between items-start mb-4' },
                  React.createElement('h3', { className: 'text-2xl font-bold text-cyan-400' }, project.title),
                  React.createElement(Terminal, { className: 'text-purple-400', size: 24 })
                ),
                React.createElement('p', { className: 'text-sm text-gray-400 mb-4' }, project.type),
                React.createElement('p', { className: 'text-gray-300 mb-4' }, project.description),
                React.createElement(
                  'div',
                  { className: 'mb-4' },
                  React.createElement('h4', { className: 'font-semibold text-purple-400 mb-2' }, 'Key Highlights:'),
                  React.createElement(
                    'ul',
                    { className: 'space-y-1' },
                    project.highlights.map((highlight, i) =>
                      React.createElement(
                        'li',
                        { key: i, className: 'text-sm text-gray-400 flex items-start' },
                        React.createElement('span', { className: 'text-cyan-400 mr-2' }, '▹'),
                        highlight
                      )
                    )
                  )
                ),
                React.createElement(
                  'div',
                  { className: 'flex flex-wrap gap-2' },
                  project.tech.map((tech, i) =>
                    React.createElement('span', { key: i, className: 'px-3 py-1 bg-slate-700 rounded-full text-xs text-cyan-400' }, tech)
                  )
                )
              )
            )
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6' },
      React.createElement(
        'div',
        { className: 'max-w-5xl mx-auto' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent' },
          'Professional Experience'
        ),
        React.createElement(
          'div',
          { className: 'bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20' },
          React.createElement(
            'div',
            { className: 'flex flex-col md:flex-row justify-between items-start mb-6' },
            React.createElement(
              'div',
              null,
              React.createElement('h3', { className: 'text-3xl font-bold text-cyan-400 mb-2' }, experience.role),
              React.createElement('p', { className: 'text-xl text-purple-400' }, experience.company),
              React.createElement('p', { className: 'text-gray-400 mt-1' }, experience.location)
            ),
            React.createElement(
              'div',
              { className: 'mt-4 md:mt-0' },
              React.createElement('span', { className: 'px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-sm font-semibold' }, experience.period)
            )
          ),
          React.createElement(
            'div',
            { className: 'space-y-4 mt-6' },
            experience.achievements.map((achievement, idx) =>
              React.createElement(
                'div',
                { key: idx, className: 'flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors duration-300' },
                React.createElement(Briefcase, { className: 'text-cyan-400 flex-shrink-0 mt-1', size: 20 }),
                React.createElement('p', { className: 'text-gray-300' }, achievement)
              )
            )
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6 bg-slate-900/50' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent' },
          'Certifications & Training'
        ),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' },
          certifications.map((cert, idx) =>
            React.createElement(
              'div',
              { key: idx, className: 'bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 group' },
              React.createElement(
                'div',
                { className: 'flex items-start gap-4' },
                React.createElement('span', { className: 'text-4xl group-hover:scale-110 transition-transform duration-300' }, cert.icon),
                React.createElement(
                  'div',
                  { className: 'flex-1' },
                  React.createElement('h3', { className: 'font-bold text-cyan-400 mb-2' }, cert.name),
                  React.createElement('p', { className: 'text-sm text-gray-400' }, cert.org),
                  React.createElement('span', { className: 'inline-block mt-2 px-3 py-1 bg-purple-600/50 rounded-full text-xs' }, cert.year)
                )
              )
            )
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6' },
      React.createElement(
        'div',
        { className: 'max-w-5xl mx-auto' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent' },
          'Education'
        ),
        React.createElement(
          'div',
          { className: 'bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20' },
          React.createElement(
            'div',
            { className: 'flex items-start gap-6' },
            React.createElement(GraduationCap, { className: 'text-cyan-400', size: 48 }),
            React.createElement(
              'div',
              { className: 'flex-1' },
              React.createElement('h3', { className: 'text-2xl font-bold text-cyan-400 mb-2' }, 'Bachelor of Technology in Computer Science'),
              React.createElement('p', { className: 'text-xl text-purple-400 mb-2' }, 'Hyderabad Institute of Technology and Management'),
              React.createElement(
                'div',
                { className: 'flex flex-wrap gap-4 text-gray-400 mb-4' },
                React.createElement('span', null, '📍 Hyderabad'),
                React.createElement('span', null, '📅 2021 – 2025'),
                React.createElement('span', { className: 'px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-white text-sm' }, '75% Aggregate')
              ),
              React.createElement(
                'p',
                { className: 'text-gray-400 text-sm' },
                React.createElement('strong', { className: 'text-purple-400' }, 'Relevant Coursework:'),
                ' Data Structures & Algorithms, Database Management Systems, Software Engineering, Cloud Computing, Testing & Quality Assurance'
              )
            )
          )
        )
      )
    ),

    React.createElement(
      'section',
      { className: 'py-20 px-6 bg-slate-900/50' },
      React.createElement(
        'div',
        { className: 'max-w-4xl mx-auto text-center' },
        React.createElement(
          'h2',
          { className: 'text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent' },
          "Let's Build Something Amazing"
        ),
        React.createElement(
          'p',
          { className: 'text-xl text-gray-300 mb-12' },
          "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision."
        ),
        React.createElement(
          'div',
          { className: 'grid md:grid-cols-3 gap-6' },
          React.createElement(
            'a',
            { href: 'mailto:saitejacharymoroju@gmail.com', className: 'bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 group' },
            React.createElement(Mail, { className: 'mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform', size: 32 }),
            React.createElement('h3', { className: 'font-bold mb-2' }, 'Email'),
            React.createElement('p', { className: 'text-sm text-gray-400 break-all' }, 'saitejacharymoroju@gmail.com')
          ),
          React.createElement(
            'a',
            { href: 'https://linkedin.com/in/moroju-saiteja-chary-26a0b1246', target: '_blank', rel: 'noopener noreferrer', className: 'bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 group' },
            React.createElement(Linkedin, { className: 'mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform', size: 32 }),
            React.createElement('h3', { className: 'font-bold mb-2' }, 'LinkedIn'),
            React.createElement('p', { className: 'text-sm text-gray-400' }, 'Connect with me')
          ),
          React.createElement(
            'a',
            { href: 'https://github.com/SaitejaMoroj', target: '_blank', rel: 'noopener noreferrer', className: 'bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 group' },
            React.createElement(Github, { className: 'mx-auto mb-4 text-cyan-400 group-hover:scale-110 transition-transform', size: 32 }),
            React.createElement('h3', { className: 'font-bold mb-2' }, 'GitHub'),
            React.createElement('p', { className: 'text-sm text-gray-400' }, 'Check out my work')
          )
        )
      )
    ),

    React.createElement(
      'footer',
      { className: 'py-8 px-6 border-t border-purple-500/20' },
      React.createElement(
        'div',
        { className: 'max-w-7xl mx-auto text-center text-gray-400' },
        React.createElement('p', { className: 'mb-2' }, '© 2025 Saiteja Chary Moroju. Crafted with passion and code.'),
        React.createElement('p', { className: 'text-sm' }, 'Full-Stack Developer | QA Automation Engineer | Cloud Enthusiast')
      )
    )
  );
}

export default Portfolio;