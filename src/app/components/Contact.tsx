import { Mail, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { sendContactMessage } from "../../api/contact";
import { usePublicProfile } from "../../hooks/useUser";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  botcheck: string;
};

type FeedbackState = {
  type: "success" | "error";
  message: string;
} | null;

type ContactInfoItem = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

const FORM_DEFAULT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: "",
};

const INPUT_CLASS_NAME =
  "border-white/10 bg-white/5 transition-all focus:border-cyan-500 focus:bg-white/10";

const MESSAGES = {
  submitError: "Não foi possível enviar a mensagem. Tente novamente.",
  success: "Mensagem enviada com sucesso. Vou responder em breve.",
  genericError: "Ocorreu um erro ao enviar a mensagem.",
} as const;

function getErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "response" in error &&
    error.response &&
    typeof error.response === "object" &&
    "data" in error.response
  ) {
    const data = error.response.data as { message?: unknown };
    if (typeof data?.message === "string") {
      return data.message;
    }
  }
  return error instanceof Error ? error.message : MESSAGES.genericError;
}

function ContactInfoCard({
  info,
  index,
}: {
  info: ContactInfoItem;
  index: number;
}) {
  return (
    <motion.div
      key={info.label}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ x: 8 }}
    >
      <Card className="group border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] transition-all duration-300 hover:border-cyan-500/30">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500"
            >
              <info.icon className="h-5 w-5 text-white" />
            </motion.div>
            <div className="min-w-0 flex-1">
              <p className="mb-1 font-mono text-xs text-gray-400">
                {info.label}
              </p>
              {info.href ? (
                <a
                  href={info.href}
                  className="block break-all text-sm transition-colors hover:text-cyan-400 group-hover:text-cyan-400"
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
  );
}

export function Contact() {
  const [feedbackMessage, setFeedbackMessage] = useState<FeedbackState>(null);
  const navigate = useNavigate();
  const { data: profile } = usePublicProfile();

  const contactEmail = profile?.contactEmail || "tiagoemiliodsantos@gmail.com";
  const phone = profile?.phone || "+351 965 555 021";
  const location = profile?.location || "Bragança, Portugal";

  const contactInfo: ContactInfoItem[] = [
    {
      icon: Mail,
      label: "Email",
      value: contactEmail,
      href: `mailto:${contactEmail}`,
    },
    {
      icon: Phone,
      label: "Telefone",
      value: phone,
      href: `tel:${phone.replace(/\s+/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Localização",
      value: location,
    },
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: FORM_DEFAULT_VALUES,
  });

  const handleContactSubmit = async (values: ContactFormValues) => {
    setFeedbackMessage(null);

    // Honeypot anti-spam check
    if (values.botcheck.trim()) {
      reset(FORM_DEFAULT_VALUES);
      navigate("/obrigado");
      return;
    }

    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      toast.success(MESSAGES.success);
      reset(FORM_DEFAULT_VALUES);
      navigate("/obrigado");
    } catch (error) {
      const errMsg = getErrorMessage(error);
      setFeedbackMessage({
        type: "error",
        message: errMsg,
      });
      toast.error("Erro ao enviar mensagem", { description: errMsg });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-24"
    >
      <div className="absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 blur-[128px]" />

      <div className="container relative mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-sm text-cyan-400">04.</span>
            <div className="h-px flex-1 bg-gradient-to-r from-cyan-500/50 to-transparent" />
          </div>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-4xl">
            Vamos{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Conversar
            </span>
          </h2>
          <p className="max-w-2xl text-base text-gray-400">
            Tem um projeto em mente ou quer discutir uma oportunidade? Adoraria
            ouvir de si.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <div className="space-y-6">
              <div className="mb-8">
                <h3 className="mb-3 text-xl font-semibold text-cyan-400">
                  Informações de Contacto
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {profile?.availabilityActive !== false
                    ? `${profile?.availabilityLabel || "Disponível para novos projetos e oportunidades"}. Respondo normalmente em 24 horas.`
                    : "Respondo normalmente em 24 horas."}
                </p>
              </div>

              {contactInfo.map((info, index) => (
                <ContactInfoCard key={info.label} info={info} index={index} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <Card className="relative overflow-hidden border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-indigo-500/5" />

              <CardContent className="relative p-6 sm:p-8">
                <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                  <Send className="h-5 w-5 text-cyan-400" />
                  Enviar Mensagem
                </h3>

                <form
                  onSubmit={handleSubmit(handleContactSubmit)}
                  className="space-y-5"
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    {...register("botcheck")}
                  />

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-mono text-gray-400"
                      >
                        Nome
                      </label>
                      <Input
                        id="name"
                        autoComplete="name"
                        placeholder="O seu nome"
                        className={INPUT_CLASS_NAME}
                        aria-invalid={errors.name ? "true" : "false"}
                        {...register("name", {
                          required: "O nome é obrigatório.",
                          minLength: {
                            value: 2,
                            message: "O nome deve ter pelo menos 2 caracteres.",
                          },
                        })}
                      />
                      {errors.name && (
                        <p className="text-sm text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-mono text-gray-400"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="seu@email.com"
                        className={INPUT_CLASS_NAME}
                        aria-invalid={errors.email ? "true" : "false"}
                        {...register("email", {
                          required: "O email é obrigatório.",
                          pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "Introduza um email válido.",
                          },
                        })}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="text-sm font-mono text-gray-400"
                    >
                      Assunto
                    </label>
                    <Input
                      id="subject"
                      placeholder="Assunto da mensagem"
                      className={INPUT_CLASS_NAME}
                      aria-invalid={errors.subject ? "true" : "false"}
                      {...register("subject", {
                        required: "O assunto é obrigatório.",
                        minLength: {
                          value: 5,
                          message: "O assunto deve ter pelo menos 5 caracteres.",
                        },
                      })}
                    />
                    {errors.subject && (
                      <p className="text-sm text-red-400">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-mono text-gray-400"
                    >
                      Mensagem
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Descreva o seu projeto ou a oportunidade..."
                      rows={6}
                      className={INPUT_CLASS_NAME}
                      aria-invalid={errors.message ? "true" : "false"}
                      {...register("message", {
                        required: "A mensagem é obrigatória.",
                        minLength: {
                          value: 10,
                          message:
                            "A mensagem deve ter pelo menos 10 caracteres.",
                        },
                      })}
                    />
                    {errors.message && (
                      <p className="text-sm text-red-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative h-12 w-full cursor-pointer overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600"
                  >
                    <motion.span
                      className="relative z-10 flex items-center justify-center gap-2"
                      animate={isSubmitting ? { opacity: 0.7 } : { opacity: 1 }}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                          />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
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

                  {feedbackMessage && (
                    <p
                      className={
                        feedbackMessage.type === "success"
                          ? "text-sm text-cyan-400"
                          : "text-sm text-red-400"
                      }
                      aria-live="polite"
                    >
                      {feedbackMessage.message}
                    </p>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
