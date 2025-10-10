export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Tiga on Tech
      </h1>
      <p className="mb-4">
        {`I'm a Staff Software Engineer at Airbnb, leading teams and driving projects from inception to launch. With ~10 years in Android development covering Apps, Android Framework and Linux Kernel, I specialize in solving large, open-ended technical problems without clearly-known solutions.`}
      </p>
      <p className="mb-4">
        {`Previously at Tencent, I worked in mobile security focusing on detecting and analyzing malicious software on Android, sharpening my skills in reverse engineering and security research. I'm passionate about Android Development, Java, Kotlin, Linux Kernel, and Android Framework.`}
      </p>
      <p className="mb-4">
        {`In recent years, I've been exploring AI and AI applications, bringing my mobile development and security expertise to the rapidly evolving field of artificial intelligence. I'm particularly interested in how AI can enhance mobile experiences and security solutions.`}
      </p>
      <p className="mb-4">
        {`I'm also passionate about developing tech solutions for physics education, inspired by my wife's work as a physics teacher at `}
        <a 
          href="https://ypphy.me" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
        >
          ypphy.me
        </a>
        {`. I believe technology can revolutionize how we teach and learn physics, making complex concepts more accessible and engaging through innovative mobile and web applications.`}
      </p>
    </section>
  )
}
