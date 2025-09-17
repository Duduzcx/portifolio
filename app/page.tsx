"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, ExternalLink, Code, Terminal, Cpu, Database, Instagram } from "lucide-react"
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton"
import Navbar from "@/components/navbar"
import Image from "next/image"

export default function Portfolio() {
  const projects = [
    {
      title: "Site de Podologia",
      description: "Website profissional desenvolvido para clínica de podologia com design responsivo e moderno",
      image: "/propepodologia-website.png",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      link: "https://propepodologia.com",
    },
    {
      title: "Site de Advocacia",
      description: "Website profissional para escritório de advocacia com design elegante e funcionalidades modernas",
      image: "/advocacia-website.png",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      link: "https://advocaciasa.netlify.app",
    },
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <WhatsAppFloatingButton />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-black to-blue-500/5"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-32 w-1 h-1 bg-blue-500 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse delay-500"></div>
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10 pt-16 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 animate-slide-up">
              <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-full flex items-center justify-center p-4 overflow-hidden hover:scale-105 transition-transform duration-300">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={96}
                  height={96}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
            </div>
            <h1 className="font-mono font-bold text-4xl md:text-6xl lg:text-7xl mb-6 animate-slide-up delay-200">
              <span className="text-green-500">{">"}</span> Olá, eu sou <span className="text-green-500">Eduardo</span>
              <span className="animate-pulse">_</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 font-mono animate-slide-up delay-300">
              Desenvolvedor Web | Web Developer
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-500">
              <Button
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-black font-mono hover:scale-105 transition-all duration-300"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="mr-2 h-5 w-5" />
                Contato
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-mono bg-transparent hover:scale-105 transition-all duration-300"
                onClick={() => scrollToSection("projects")}
              >
                <Code className="mr-2 h-5 w-5" />
                Ver Projetos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-mono font-bold text-3xl md:text-4xl mb-12 text-center">
              <span className="text-green-500 animate-slide-in-left">{"<"}</span>
              <span className="animate-fade-in delay-300">Eu</span>
              <span className="text-green-500 animate-slide-in-right delay-500">{"/>"}</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-left delay-200">
                <p className="text-lg leading-relaxed mb-6 text-gray-300 font-mono animate-slide-up delay-400">
                  Desenvolvo páginas e sistemas web responsivos e de layout atrativo. Hoje na área de desenvolvimento
                  vivo o aprendizado continuo, focando em programação. Busco oportunidades no mercado como dev e, em um
                  futuro próximo, viso me tornar um desenvolvedor Full Stack.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center space-x-2 bg-gray-800 px-3 py-1 rounded hover:bg-gray-700 transition-colors duration-300 animate-slide-up delay-600">
                    <Cpu className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-mono">Frontend</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-gray-800 px-3 py-1 rounded hover:bg-gray-700 transition-colors duration-300 animate-slide-up delay-700">
                    <Database className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-mono">Backend</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-gray-800 px-3 py-1 rounded hover:bg-gray-700 transition-colors duration-300 animate-slide-up delay-800">
                    <Terminal className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-mono">DevOps</span>
                  </div>
                </div>
              </div>
              <div className="space-y-6 animate-fade-in-right delay-400">
                <div className="bg-gray-800 p-4 rounded-lg border border-green-500/20 hover:border-green-500/40 transition-all duration-300 animate-slide-up delay-600">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-green-500">React/Next.js</span>
                    <span className="text-green-500 font-mono text-sm animate-fade-in delay-1000">95%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full animate-progress-bar delay-800"
                      style={{ width: "95%" }}
                    ></div>
                  </div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 animate-slide-up delay-700">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-blue-500">Node.js/Python</span>
                    <span className="text-blue-500 font-mono text-sm animate-fade-in delay-1200">90%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full animate-progress-bar delay-1000"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-mono font-bold text-3xl md:text-4xl mb-12 text-center">
              <span className="text-green-500 animate-slide-in-left">{"<"}</span>
              <span className="animate-fade-in-up delay-300">Skills</span>
              <span className="text-green-500 animate-slide-in-right delay-500">{"/>"}</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {["HTML", "TypeScript", "Python", "AWS", "Css", "Git"].map((skill, index) => (
                <div
                  key={skill}
                  className="bg-gray-900 border border-green-500/20 hover:border-green-500/50 p-3 rounded text-center transition-all hover:bg-gray-800 animate-fade-in-up cursor-pointer"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <span className="font-mono text-sm text-green-500 hover:text-white transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-mono font-bold text-3xl md:text-4xl mb-12 text-center">
              <span className="text-green-500 animate-slide-in-left">{"<"}</span>
              <span className="animate-fade-in-up delay-300">Projetos</span>
              <span className="text-green-500 animate-slide-in-right delay-500">{"/>"}</span>
            </h2>
            <div className={projects.length === 1 ? "flex justify-center" : "grid md:grid-cols-2 gap-8 justify-center"}>
              {projects.length === 1 ? (
                <div className="max-w-md">
                  {projects.map((project, index) => (
                    <Card
                      key={index}
                      className="bg-gray-900 border-green-500/20 hover:border-green-500/50 transition-all group hover:scale-105 animate-fade-in-up delay-600 cursor-pointer"
                    >
                      <CardHeader className="p-0">
                        <div className="relative overflow-hidden rounded-t-lg">
                          <Image
                            src={project.image || "/placeholder.svg"}
                            alt={project.title}
                            width={400}
                            height={200}
                            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                            <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                              <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <Button
                                  size="sm"
                                  className="bg-green-500 text-black hover:scale-110 transition-all duration-300"
                                >
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-6">
                        <CardTitle className="font-mono text-green-500 mb-2 group-hover:text-white transition-colors duration-300">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-gray-400 mb-4 font-mono text-sm group-hover:text-gray-300 transition-colors duration-300">
                          {project.description}
                        </CardDescription>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag, tagIndex) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="border-green-500/30 text-green-500 font-mono text-xs bg-gray-800 hover:bg-green-500/10 transition-all duration-300 animate-fade-in"
                              style={{ animationDelay: `${800 + tagIndex * 100}ms` }}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="text-center">
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-green-500 hover:bg-green-600 text-black font-mono hover:scale-105 transition-all duration-300 w-full">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Visitar Site
                            </Button>
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                projects.map((project, index) => (
                  <Card
                    key={index}
                    className="bg-gray-900 border-green-500/20 hover:border-green-500/50 transition-all group hover:scale-105 animate-fade-in-up cursor-pointer max-w-md mx-auto"
                    style={{ animationDelay: `${600 + index * 200}ms` }}
                  >
                    <CardHeader className="p-0">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          width={400}
                          height={200}
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                          <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              <Button
                                size="sm"
                                className="bg-green-500 text-black hover:scale-110 transition-all duration-300"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </a>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      <CardTitle className="font-mono text-green-500 mb-2 group-hover:text-white transition-colors duration-300">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-gray-400 mb-4 font-mono text-sm group-hover:text-gray-300 transition-colors duration-300">
                        {project.description}
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, tagIndex) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="border-green-500/30 text-green-500 font-mono text-xs bg-gray-800 hover:bg-green-500/10 transition-all duration-300 animate-fade-in"
                            style={{ animationDelay: `${800 + tagIndex * 100}ms` }}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-center">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <Button className="bg-green-500 hover:bg-green-600 text-black font-mono hover:scale-105 transition-all duration-300 w-full">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Visitar Site
                          </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-mono font-bold text-3xl md:text-4xl mb-12 text-center">
              <span className="text-green-500 animate-slide-in-left">{"<"}</span>
              <span className="animate-fade-in-up delay-300">Contato</span>
              <span className="text-green-500 animate-slide-in-right delay-500">{"/>"}</span>
            </h2>
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-6 text-green-500 font-mono animate-fade-in-up delay-400">
                Vamos trabalhar juntos!
              </h3>
              <p className="text-lg leading-relaxed mb-8 text-gray-300 font-mono max-w-2xl mx-auto animate-slide-up delay-600">
                Estou sempre aberto a novas oportunidades e projetos interessantes. Entre em contato comigo!
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-800">
                <a
                  href="mailto:zcxpages@gmail.com"
                  className="flex items-center space-x-3 bg-gray-900 px-6 py-3 rounded-lg border border-green-500/20 hover:border-green-500/50 transition-all duration-300 group"
                >
                  <Mail className="h-5 w-5 text-green-500" />
                  <span className="font-mono text-green-500 group-hover:text-white transition-colors duration-300">
                    Email
                  </span>
                </a>
                <a
                  href="https://instagram.com/zcxpages"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 bg-gray-900 px-6 py-3 rounded-lg border border-green-500/20 hover:border-green-500/50 transition-all duration-300 group"
                >
                  <Instagram className="h-5 w-5 text-green-500" />
                  <span className="font-mono text-green-500 group-hover:text-white transition-colors duration-300">
                    @zcxpages
                  </span>
                </a>
                <a
                  href={`https://wa.me/5511921572675?text=${encodeURIComponent('Olá, Eduardo! Tenho interesse em criar um site, podemos conversar?')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 bg-gray-900 px-6 py-3 rounded-lg border border-green-500/20 hover:border-green-500/50 transition-all duration-300 group"
                >
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5 text-green-500"><path d="M12 2C6.477 2 2 6.477 2 12c0 1.837.504 3.629 1.457 5.192L2 22l4.93-1.444A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.64 0-3.232-.443-4.61-1.28l-.33-.197-2.924.857.834-2.89-.215-.338C4.443 15.232 4 13.64 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8zm4.13-6.19c-.225-.113-1.33-.657-1.535-.732-.205-.075-.354-.113-.504.112-.15.225-.577.732-.707.882-.13.15-.262.169-.487.056-.225-.113-.949-.349-1.808-1.112-.669-.596-1.12-1.332-1.252-1.557-.131-.225-.014-.347.099-.46.102-.101.225-.262.337-.393.112-.131.149-.225.224-.375.075-.15.037-.281-.018-.393-.056-.112-.504-1.217-.691-1.668-.182-.438-.367-.378-.504-.385-.131-.007-.281-.009-.432-.009-.15 0-.393.056-.6.281-.206.225-.79.773-.79 1.885s.81 2.188.922 2.339c.112.15 1.597 2.443 3.877 3.326.542.187.965.299 1.296.383.544.138 1.04.118 1.432.072.437-.052 1.33-.544 1.518-1.07.188-.525.188-.974.131-1.07-.056-.094-.206-.15-.431-.263z"/></svg>
                  <span className="font-mono text-green-500 group-hover:text-white transition-colors duration-300">
                    WhatsApp
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 border-t border-green-500/20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 font-mono text-sm animate-fade-in">© 2025 ZcxPages</p>
        </div>
      </footer>
    </div>
  )
}
