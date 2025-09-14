'use client';

import { useEffect, useState, useRef, useMemo } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    projects: 0,
    experience: 0,
    clients: 0,
    technologies: 0
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(() => [
    { label: 'Projects Completed', value: 25, key: 'projects' },
    { label: 'Years Experience', value: 3, key: 'experience' },
    { label: 'Happy Clients', value: 15, key: 'clients' },
    { label: 'Technologies', value: 12, key: 'technologies' }
  ], []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Start counter animation
          stats.forEach((stat) => {
            let start = 0;
            const end = stat.value;
            const duration = 2000;
            const increment = end / (duration / 16);
            
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounters(prev => ({
                ...prev,
                [stat.key]: Math.floor(start)
              }));
            }, 16);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [stats]);

  return (
    <section id="about" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-blue-600">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Passionate Developer & Problem Solver
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I&apos;m a dedicated full-stack developer with a passion for creating 
                innovative web solutions. My journey in programming started 3 years ago, 
                and since then, I&apos;ve been constantly learning and evolving with the 
                latest technologies.
              </p>
              <p>
                I specialize in modern JavaScript frameworks, particularly React and Next.js, 
                along with backend technologies like Node.js and Python. I believe in 
                writing clean, maintainable code and creating user experiences that 
                make a difference.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the 
                developer community.
              </p>
            </div>

            {/* Skills Progress */}
            <div className="mt-8 space-y-4">
              {[
                { skill: 'Frontend Development', percentage: 90 },
                { skill: 'Backend Development', percentage: 85 },
                { skill: 'UI/UX Design', percentage: 75 },
                { skill: 'Database Management', percentage: 80 }
              ].map((item, index) => (
                <div key={item.skill} className="space-y-2">
                  <div className="flex justify-between text-sm font-medium text-gray-700">
                    <span>{item.skill}</span>
                    <span>{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: isVisible ? `${item.percentage}%` : '0%',
                        transitionDelay: `${800 + index * 200}ms`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className={`transform transition-all duration-1000 delay-500 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div 
                  key={stat.label}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl text-center hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2">
                    {counters[stat.key as keyof typeof counters]}+
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Personal Info */}
            <div className="mt-8 bg-gray-50 p-6 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Personal Info</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">Jakarta, Indonesia</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Age:</span>
                  <span className="font-medium">25 Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">john@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-medium">+62 123 456 789</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;