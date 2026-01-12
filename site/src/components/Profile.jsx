import React from 'react'

export default function Profile() {
  return (
    <div className="flex flex-col bg-black min-h-screen text-white">
      <div className="self-stretch py-4 px-8">
        <div className="flex justify-between items-start pb-10">
          <div className="flex flex-col shrink-0 items-start pr-12">
            <span className="text-white text-2xl font-bold">Seraphin Haeuptli</span>
            <span className="text-[#34C759] text-2xl">Code Producer</span>
          </div>
          <span className="text-white text-2xl font-bold">About</span>
        </div>

        <div className="flex items-start self-stretch gap-5">
          <div className="flex flex-col shrink-0 items-start w-72">
            <div className="flex flex-col items-start py-8 pl-1.5 pr-12">
              <span className="text-white text-base">
                Ambitious developer with a passion for AI and computer science. Aspiring to study CS at ETH Zurich while building practical experience through real-world projects. Available for freelance work and collaboration opportunities.
              </span>
            </div>

            <div className="flex items-center bg-black py-3 w-full">
              <a href="mailto:you@example.com" className="text-white text-xs font-bold ml-1.5">
                Contact on Email
              </a>
              <span className="text-white text-[9px] font-bold ml-auto">↗</span>
            </div>

            <div className="flex items-center bg-black py-3 w-full">
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="text-white text-xs ml-1.5">
                Contact on Insta
              </a>
              <span className="text-white text-[9px] font-bold ml-auto">↗</span>
            </div>

            <div className="flex items-center bg-black py-3 w-full">
              <a href="https://github.com/yourname" target="_blank" rel="noopener noreferrer" className="text-white text-xs ml-1.5">
                Github
              </a>
              <span className="text-white text-[9px] font-bold ml-auto">↗</span>
            </div>
          </div>

          <div className="flex-1 pl-5">
            <div className="flex flex-col items-start self-stretch pt-8">
              <span className="text-white text-xs font-bold mb-10">Experience</span>

              <div className="flex flex-col self-stretch mb-20 gap-12">
                <div className="flex items-start self-stretch pt-5 gap-8">
                  <div className="flex flex-1 flex-col items-start gap-3">
                    <span className="text-white text-[15px] font-bold">Newcomer</span>
                    <div className="flex flex-col items-start self-stretch gap-0.5">
                      <a href="https://github.com/yourname" target="_blank" rel="noopener noreferrer" className="text-[#34C759] text-base">Github ↗</a>
                      <span className="text-[#34C759] text-base">Offering Professional Assistance</span>
                      <span className="text-[#34C759] text-base">Remote &amp; Switzerland, AG</span>
                    </div>
                  </div>
                  <span className="flex-1 text-white text-base">
                    I'm a developer driven by two core principles: creation and education. While I'm early in my professional journey, I bring fresh perspectives, genuine curiosity, and an unwavering commitment to learning and growth.
                    What I lack in years of experience, I make up for in dedication and adaptability. I approach every project as an opportunity to expand my skills and deliver value. My workflow is constantly evolving as I absorb new technologies, best practices, and feedback.
                  </span>
                </div>

                <div className="flex items-start self-stretch pt-5 gap-8">
                  <div className="flex flex-1 flex-col items-start gap-3">
                    <span className="text-white text-base font-bold">Vibe Coding</span>
                    <div className="flex flex-col items-start self-stretch gap-0.5">
                      <a href="#" className="text-[#34C759] text-base">Github ↗</a>
                      <a href="#" className="text-[#34C759] text-base">Guide to Vibecoding ↗</a>
                    </div>
                  </div>
                  <span className="flex-1 text-white text-base">
                    I work with AI models like Claude and Gemini as coding partners — a practice sometimes called "vibe coding." It's accelerated my learning and prototyping speed dramatically, but I've learned the importance of understanding the why behind generated code, not just copying it. The challenge is staying disciplined: using AI as a teaching tool while building genuine problem-solving skills. It's a powerful combination when done thoughtfully.
                  </span>
                </div>

                <div className="flex items-start self-stretch pt-5 gap-8">
                  <div className="flex flex-1 flex-col items-start gap-3">
                    <span className="text-white text-base font-bold">Photo editing</span>
                    <div className="flex flex-col items-start self-stretch gap-0.5">
                      <span className="text-[#34C759] text-base">.....</span>
                      <span className="text-[#34C759] text-base">.....</span>
                      <span className="text-[#34C759] text-base">.....</span>
                    </div>
                  </div>
                  <span className="text-white text-base">......</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start self-stretch pt-8">
              <span className="text-white text-xs font-bold mb-10">Skills</span>
              <div className="flex items-start self-stretch mb-20 gap-10">
                <div className="flex flex-1 flex-col items-start gap-6">
                  <span className="text-[#34C759] text-[15px] max-w-xs">
                    Operating Systems &amp; Environment
                    {'\n\n'}
                    Linux system administration and workflow
                    {'\n'}
                    Command-line proficiency
                    {'\n'}
                    Development environment setup and configuration
                  </span>
                  <span className="text-[#34C759] text-[15px] max-w-xs">
                    Communication &amp; Collaboration
                    {'\n\n'}
                    Clear technical documentation
                    {'\n'}
                    Client requirement gathering and translation
                    {'\n'}
                    Project updates and progress reporting
                    {'\n'}
                    Explaining technical concepts to non-technical stakeholders
                  </span>
                </div>
                <span className="flex-1 text-[#34C759] text-[15px]">
                  Full-stack Web Development
                  {'\n\n'}
                  End-to-end website creation and deployment
                  {'\n'}
                  Client-server architecture understanding
                  {'\n'}
                  Restful API design and implementation
                  {'\n'}
                  Version control (Git)
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start self-stretch pt-8">
              <span className="text-white text-xs font-bold mb-10">Education</span>
              <div className="flex items-center self-stretch mb-20">
                <span className="text-white text-base mr-10">Neue Kantonsschule Aarau (nksa)</span>
                <span className="text-white text-base">Highschool</span>
              </div>
            </div>

            <div className="flex flex-col items-start self-stretch pt-4 pb-20 gap-6">
              <span className="text-white text-xs font-bold">Recommendations:</span>
              <span className="text-white text-base">Be my first customer and get cited ;)</span>
            </div>

            <div className="flex flex-col items-start self-stretch pt-20">
              <span className="text-white text-2xl font-bold mb-5">Contact me</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
