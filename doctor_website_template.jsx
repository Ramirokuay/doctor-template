import React from "react";
import { Calendar, Clock, MapPin, Phone, Mail, Stethoscope, ShieldCheck, HeartPulse, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DoctorWebsiteTemplate() {
  const services = [
    {
      title: "Consulta general",
      description: "Evaluación médica inicial, diagnóstico y seguimiento personalizado.",
      icon: Stethoscope,
    },
    {
      title: "Chequeo preventivo",
      description: "Revisión integral para detectar riesgos y cuidar tu salud a tiempo.",
      icon: ShieldCheck,
    },
    {
      title: "Control de padecimientos",
      description: "Acompañamiento para diabetes, hipertensión, colesterol y otros padecimientos crónicos.",
      icon: HeartPulse,
    },
  ];

  const testimonials = [
    "Excelente atención, muy claro al explicar el diagnóstico.",
    "Pude agendar rápido y la consulta fue muy profesional.",
    "Me dio mucha confianza desde la primera consulta.",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <Stethoscope size={22} />
            </div>
            <div>
              <p className="font-bold leading-none">Dr. Nombre Apellido</p>
              <p className="text-xs text-slate-500">Medicina General</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#inicio" className="hover:text-blue-600">Inicio</a>
            <a href="#servicios" className="hover:text-blue-600">Servicios</a>
            <a href="#agenda" className="hover:text-blue-600">Agendar</a>
            <a href="#contacto" className="hover:text-blue-600">Contacto</a>
          </nav>

          <Button asChild className="rounded-2xl bg-blue-600 hover:bg-blue-700">
            <a href="#agenda">Agendar consulta</a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            <Calendar size={16} /> Agenda en línea disponible
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Atención médica clara, humana y personalizada.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Soy el Dr. Nombre Apellido, especialista en Medicina General. Mi enfoque es ayudarte a entender tu salud, resolver tus dudas y crear un plan de atención adecuado para ti.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-2xl bg-blue-600 hover:bg-blue-700">
              <a href="#agenda">Agendar consulta</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-2xl">
              <a href="#servicios">Ver servicios</a>
            </Button>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
            <div className="flex items-center gap-2"><Clock size={16} /> Lun - Vie</div>
            <div className="flex items-center gap-2"><MapPin size={16} /> Monterrey, N.L.</div>
            <div className="flex items-center gap-2"><Phone size={16} /> 81 0000 0000</div>
          </div>
        </div>

        <Card className="overflow-hidden rounded-3xl border-0 shadow-xl">
          <CardContent className="p-0">
            <div className="flex aspect-[4/5] items-end bg-gradient-to-br from-blue-100 via-white to-cyan-100 p-8">
              <div className="rounded-3xl bg-white/85 p-6 shadow-lg backdrop-blur">
                <p className="text-sm font-medium text-blue-700">Doctor certificado</p>
                <h2 className="mt-2 text-2xl font-bold">Dr. Nombre Apellido</h2>
                <p className="mt-2 text-slate-600">Cédula profesional: 0000000</p>
                <p className="mt-4 text-sm text-slate-500">
                  Aquí puede ir una fotografía profesional del doctor o una imagen de consultorio.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Services */}
      <section id="servicios" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <p className="font-semibold text-blue-600">Servicios</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Consulta y seguimiento para cuidar tu salud.</h2>
            <p className="mt-4 text-slate-600">
              Personaliza esta sección según la especialidad del doctor: pediatría, ginecología, dermatología, psicología, nutrición, etc.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="rounded-3xl border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scheduling */}
      <section id="agenda" className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <div>
            <p className="font-semibold text-blue-600">Agenda en línea</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Elige un horario disponible para tu consulta.</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Esta sección puede conectarse con Calendly, Cal.com, Google Calendar Appointment Schedule o un sistema propio de citas. La disponibilidad se sincroniza con el calendario del doctor.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Clock size={16} /> Duración sugerida: 30 - 45 minutos</p>
              <p className="flex items-center gap-2"><Calendar size={16} /> Confirmación automática por correo</p>
              <p className="flex items-center gap-2"><ShieldCheck size={16} /> Evita dobles reservas con disponibilidad sincronizada</p>
            </div>
          </div>

          <Card className="rounded-3xl border-0 shadow-xl">
            <CardContent className="p-4 md:p-6">
              <div className="mb-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
                Reemplaza este bloque con el iframe o widget de agenda. Ejemplo: Calendly, Cal.com o Google Calendar Appointment Schedule.
              </div>

              {/* Ejemplo de iframe:
                <iframe
                  src="https://calendly.com/tu-usuario/consulta"
                  width="100%"
                  height="700"
                  frameBorder="0"
                  title="Agenda tu consulta"
                />
              */}

              <div className="flex min-h-[520px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <Calendar className="mb-4 text-blue-600" size={44} />
                <h3 className="text-2xl font-bold">Widget de agenda</h3>
                <p className="mt-3 max-w-md text-slate-600">
                  Aquí aparecerán los horarios disponibles del doctor para que el paciente seleccione fecha y hora.
                </p>
                <Button className="mt-6 rounded-2xl bg-blue-600 hover:bg-blue-700">
                  Conectar calendario
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((quote, index) => (
              <Card key={quote} className="rounded-3xl border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-1 text-yellow-500">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="leading-7 text-slate-600">“{quote}”</p>
                  <p className="mt-4 text-sm font-semibold text-slate-900">Paciente {index + 1}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
          <div>
            <p className="font-semibold text-blue-600">Contacto</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">¿Tienes dudas antes de agendar?</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Puedes escribir por WhatsApp, llamar al consultorio o enviar un correo. También puedes incluir un mapa con la ubicación del consultorio.
            </p>
            <div className="mt-8 space-y-4 text-slate-700">
              <p className="flex items-center gap-3"><Phone className="text-blue-600" size={20} /> 81 0000 0000</p>
              <p className="flex items-center gap-3"><Mail className="text-blue-600" size={20} /> contacto@doctor.com</p>
              <p className="flex items-center gap-3"><MapPin className="text-blue-600" size={20} /> Dirección del consultorio, Monterrey, N.L.</p>
            </div>
          </div>

          <Card className="rounded-3xl border-0 shadow-xl">
            <CardContent className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nombre</label>
                  <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="text-sm font-medium">Teléfono o correo</label>
                  <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="Tu contacto" />
                </div>
                <div>
                  <label className="text-sm font-medium">Mensaje</label>
                  <textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" placeholder="Cuéntanos brevemente cómo podemos ayudarte" />
                </div>
                <Button type="button" className="w-full rounded-2xl bg-blue-600 py-6 hover:bg-blue-700">
                  Enviar mensaje
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Dr. Nombre Apellido. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600">Aviso de privacidad</a>
            <a href="#" className="hover:text-blue-600">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
