import { motion } from "motion/react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useState } from "react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "joao.silva@example.com",
      href: "mailto:joao.silva@example.com",
    },
    {
      icon: Phone,
      label: "Telefone",
      value: "+351 912 345 678",
      href: "tel:+351912345678",
    },
    {
      icon: MapPin,
      label: "Localização",
      value: "Lisboa, Portugal",
      href: null,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 rounded-full blur-[128px]" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-cyan-400 font-mono text-sm">04.</span>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Vamos{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Conversar
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Tem um projeto em mente ou quer discutir uma oportunidade? Adoraria ouvir de si.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-3 text-cyan-400">
                  Informações de Contacto
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Disponível para novos projetos e oportunidades. Respondo normalmente em 24 horas.
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 8 }}
                >
                  <Card className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 hover:border-cyan-500/30 transition-all duration-300 group">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-4">
                        <motion.div
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                          className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0"
                        >
                          <info.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-1 font-mono">
                            {info.label}
                          </p>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-sm hover:text-cyan-400 transition-colors group-hover:text-cyan-400"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-sm">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <Card className="bg-gradient-to-br from-white/5 to-white/[0.02] border-white/10 backdrop-blur-sm relative overflow-hidden">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-indigo-500/5" />

              <CardContent className="p-8 relative">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Send className="w-5 h-5 text-cyan-400" />
                  Enviar Mensagem
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-mono text-gray-400">
                        Nome
                      </label>
                      <Input
                        placeholder="O seu nome"
                        className="bg-white/5 border-white/10 focus:border-cyan-500 focus:bg-white/10 transition-all"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-mono text-gray-400">
                        Email
                      </label>
                      <Input
                        type="email"
                        placeholder="seu@email.com"
                        className="bg-white/5 border-white/10 focus:border-cyan-500 focus:bg-white/10 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono text-gray-400">
                      Assunto
                    </label>
                    <Input
                      placeholder="Assunto da mensagem"
                      className="bg-white/5 border-white/10 focus:border-cyan-500 focus:bg-white/10 transition-all"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono text-gray-400">
                      Mensagem
                    </label>
                    <Textarea
                      placeholder="Descreva o seu projeto ou a oportunidade..."
                      rows={6}
                      className="bg-white/5 border-white/10 focus:border-cyan-500 focus:bg-white/10 resize-none transition-all"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 relative overflow-hidden group h-12"
                  >
                    <motion.span
                      className="relative z-10 flex items-center justify-center gap-2"
                      animate={isSubmitting ? { opacity: 0.7 } : { opacity: 1 }}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Enviar Mensagem
                        </>
                      )}
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500"
                      initial={{ x: "100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
