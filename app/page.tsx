"use client"

import { CheckCircle, Shield, TrendingUp, Users, Star, AlertTriangle, Gift } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BitcoinCalculator } from "../components/bitcoin-calculator"
import { useEffect, useState } from "react"

export default function LandingPage() {
  const [currentDate, setCurrentDate] = useState("")

  useEffect(() => {
    const today = new Date()
    const formattedDate = today.toLocaleDateString("es-CO", {
      month: "2-digit",
      day: "2-digit",
      year: "2-digit",
    })
    setCurrentDate(formattedDate)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Alert Bar */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-medium">
        🎁 Este regalo es limitado — ¡presta atención para que no se te pase!
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 lg:py-16">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            Advertencia: ¡Gente común está cambiando su vida mientras vos te quedás quieto!
          </div>

          <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            🚨 ¿Cansado de Ver Subir el Bitcoin y Solo Desear? 🚀
          </h1>

          <p className="text-xl lg:text-2xl text-orange-600 font-bold mb-6">
            ¡No dejes que el miedo o la falta de conocimiento te detenga! Con este{" "}
            <span className="text-3xl bg-yellow-200 px-2 py-1 rounded">Mapa del Bitcoin</span> aprenderás todo para invertir en
            Bitcoin de forma segura!
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-4">
              Has escuchado que Bitcoin está cambiando vidas y haciendo ricos a personas comunes, pero te sentís
              perdido, con miedo de caer en estafas, o simplemente no sabés por dónde empezar?
            </p>
            <p className="text-base text-gray-600 mb-4">
              Este <strong>Mapa del Bitcoin</strong> será tu maestro (paso a paso) para entrar al mundo del Bitcoin de forma segura,
              aunque seas 100% principiante y nunca hayas invertido un peso en tu vida.
            </p>
            <p className="text-base text-gray-600">
              Las criptomonedas ya son la <strong>4ta inversión más popular</strong> en el <strong>MUNDO</strong>, y
              Bitcoin se ha valorizado
              <strong> más del 1000% en solo unos años</strong> – pero la mayoría de principiantes pierde plata porque
              no conoce lo básico.
            </p>
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-800 mb-3">
              💡 Imaginate tener la confianza de invertir en Bitcoin...
            </h3>
            <p className="text-green-700 text-lg mb-3">
              …ver tu plata crecer mucho más rápido que en una cuenta bancaria normal, que apenas le gana a la
              inflación.
            </p>
            <p className="text-green-700">
              <strong>¡No necesitás millones de pesos!</strong> Empezá con solo $200.000 COP o menos – sí, podés comprar
              fracciones de Bitcoin y entrar al juego sin ser rico — la intención es que te vuelvas uno.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-orange-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">
              <i>"¿Y por qué es una decisión inteligente escucharme?"</i>
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <p className="text-white leading-relaxed">
                  ¡Hola! Soy <strong>Santiago Pérez</strong>, y soy{" "}
                  <strong>Planificador Financiero Certificado (CFP®)</strong>. Mi pasión por las finanzas surgió de
                  algo muy personal: ver de primera mano el impacto que una buena planificación financiera tuvo en mi
                  propia familia. Fue entonces cuando me di cuenta de cuánto esta seguridad y libertad puede transformar
                  vidas, y eso me impulsó a dedicar mi carrera a ayudar a otras personas a sentir lo mismo.
                </p>

                <p className="text-white leading-relaxed">
                  A mis 41 años, he visto mucho en el mercado y en el mundo. Mi formación CFP® me dio una base sólida en
                  planificación estratégica, gestión de inversiones y análisis de mercado – y siempre, siempre, con
                  enfoque en la ética y en lo que es mejor para vos. Esta experiencia me permite navegar cómodamente
                  tanto en inversiones más tradicionales como en este fascinante universo de las criptomonedas,
                  especialmente Bitcoin.
                </p>

                <p className="text-white leading-relaxed">
                  A lo largo de mi trayectoria profesional, se me hizo clara la creciente importancia y el potencial de
                  Bitcoin. Mi objetivo es traer claridad y orientación de calidad para quienes quieren entender y, quién
                  sabe, dar los primeros pasos en este nuevo escenario.
                </p>

                <p className="text-white leading-relaxed">
                  Creo de verdad que el conocimiento es la clave para la libertad. Por eso estoy acá para llevarte de la
                  mano, desde tu primera inversión en Bitcoin, pasando por decisiones importantes, hasta explicarte la
                  seguridad en este mundo cripto. <strong>¡Vamos juntos?!</strong>
                </p>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100">
                  <div className="w-32 h-32 bg-orange-100 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden">
                    <img
                      src="/santiago-perez.png"
                      alt="Santiago Pérez - Planificador Financiero Certificado"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Santiago Pérez</h3>
                  <p className="text-orange-600 font-semibold mb-4">Planificador Financiero Certificado (CFP®)</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center justify-center gap-2">
                      <Shield className="w-4 h-4 text-orange-600" />
                      <span>11 años de experiencia</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <TrendingUp className="w-4 h-4 text-orange-600" />
                      <span>Especialista en Bitcoin</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Users className="w-4 h-4 text-orange-600" />
                      <span>+1.311 estudiantes guiados</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bitcoin Calculator Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <BitcoinCalculator />
          </div>
        </div>
      </section>

      {/* Course Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                ...por eso desarrollé el <span className="text-orange-600">Mapa del Bitcoin</span>
              </h2>
              <p className="text-xl text-gray-600">
                Una guía digital creada específicamente para quienes nunca han invertido en criptomonedas y quieren
                empezar desde cero absoluto.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <Card className="border-orange-200 bg-white shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-4">Lo Básico Simplificado</h3>
                  <p className="text-gray-600 text-center">
                    La <strong>ÚNICA</strong> explicación que necesitás sobre Bitcoin: qué es realmente, el{" "}
                    <strong>sorprendente</strong> factor que lo hace valorizarse y la <strong>revelación</strong> de
                    cómo se compara con la plata normal – todo <strong>sin jerga técnica</strong>.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-orange-200 bg-white shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-4">Práctica Directa</h3>
                  <p className="text-gray-600 text-center">
                    Mirá el <strong>PASO A PASO PRÁCTICO</strong> para tener tu primera cuenta en un exchange de
                    primera, transferir plata de forma segura y sin complicaciones para comprar Bitcoin...{" "}
                    <strong>¡empezando con solo $200.000 COP o menos</strong>!
                  </p>
                </CardContent>
              </Card>

              <Card className="border-orange-200 bg-white shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-4">Protegé Tu Plata</h3>
                  <p className="text-gray-600 text-center">
                    La <strong>Fórmula de Seguridad Cripto</strong>: cómo asegurar que tus monedas estén seguras,
                    decodificar señales del mercado para vender o mantener, y el atajo para{" "}
                    <strong>evitar fraudes</strong> que perjudican a principiantes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center">
        <a
          href="#pricing"
          className="text-center bg-orange-600 text-white hover:bg-orange-700 px-12 py-4 text-xl font-bold rounded-lg shadow-xl mb-6"
        >
          👉 ¡No pierdas más plata! Aprendé a invertir en Bitcoin ahora!
        </a>
      </div>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Con el <span className="text-orange-600">Mapa del Bitcoin</span>, vas a entender:
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <ul className="space-y-10">
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        El camino SIMPLIFICADO para adquirir tu primer Bitcoin en menos de 10 minutos, aunque nunca
                        hayas invertido antes.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        Descubrí el SECRETO detrás de la moneda digital que está cambiando el mundo – y por qué es más
                        simple de lo que parece (Explicado en el minuto 1:13 de la lección 2)
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        El "gatillo" oculto que hace que el precio del Bitcoin se dispare… y cómo podés identificarlo
                        ANTES de que sea demasiado tarde — enseñado paso a paso por el dueño de un exchange chino del
                        que seguro has oído hablar.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        NUNCA abras tu cuenta de exchange sin saber ESTO primero – un detalle simple que puede ahorrarte
                        tiempo y dolores de cabeza.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        Evitá el ERROR CRÍTICO que 7 de cada 10 personas cometen al transferir plata a exchanges de
                        cripto — con esta checklist SIMPLE tu plata llegará 100% segura al exchange.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>
                        El Indicador SECRETO que los grandes inversores usan para saber el momento exacto de vender o
                        mantener su Bitcoin.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <span>
                        <strong>Y MÁS...</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-green-700">
                      <span>
                        🎁{" "}
                        <strong>
                          Dejé un REGALO SORPRESA dentro de la app para quienes la aseguren antes del {currentDate} —
                          los que la están usando me dijeron que es injusto que yo regale esto como bonus... ¡que este
                          regalo solo ya valía el precio!
                        </strong>
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Badge variant="secondary">Testimonio Real</Badge>
                    </div>
                    <p className="text-gray-700 italic mb-3">
                      "Tenía mucha inseguridad sobre invertir en Bitcoin, pensaba que era solo para nerds. La guía me
                      mostró lo simple y seguro que es. ¡Compré mis primeros $140.000 COP de bitcoin ayer!"
                    </p>
                    <p className="text-sm font-semibold">– Juan, 34 años, freelancer</p>
                  </CardContent>
                </Card>

                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Badge variant="secondary">Testimonio Real</Badge>
                    </div>
                    <p className="text-gray-700 italic mb-3">
                      "No entendía nada, pero la guía paso a paso es tan clara que logré comprar Bitcoin en la primera
                      semana. No tengo palabras para agradecerte, Ashley. ¡Invertí poco pero ya se valorizó!"
                    </p>
                    <p className="text-sm font-semibold">– Mariana, 29 años, profesora</p>
                  </CardContent>
                </Card>

                <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
                  <h3 className="font-bold text-orange-800 mb-3">¿Por qué ahora?</h3>
                  <p className="text-orange-700">
                    Bitcoin no solo se ha valorizado miles de por ciento, sino que los expertos globales son unánimes:
                    ¡el potencial explosivo todavía está por delante! Pensalo: millones ya están migrando a las criptos,
                    incluso superando mercados establecidos. Esta no es cualquier oportunidad; ¡es la oportunidad de la
                    década que no podés perder simplemente porque no sabés cómo actuar!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">¡Asegurá Tu Acceso Ahora y Recibí Inmediatamente!</h2>

            <div className="bg-white text-gray-900 rounded-2xl p-8 mb-8 max-w-2xl mx-auto">
              <div className="text-center mb-6">
                <div className="text-sm text-gray-500 line-through mb-2">De $128.800 COP por</div>
                <div className="text-6xl font-bold text-orange-600 mb-2">$36.800 COP</div>
                <div className="text-lg text-gray-600">Pago único • Sin cuotas mensuales</div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>3 módulos completos en video</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Acceso inmediato y de por vida</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Soporte vía email, telegram y whatsapp</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Garantía de 90 días</span>
                </div>
                <div className="flex items-center gap-3 bg-yellow-100 p-3 rounded-lg">
                  <Gift className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-yellow-800">
                    BONUS: Regalo sorpresa en la app y garantía condicional de 90 días
                  </span>
                </div>
              </div>

              <a
                href="https://pay.hotmart.com/P101928600S?off=v8y7l2o9&checkoutMode=10"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-orange-600 hover:bg-orange-700 text-white py-4 text-xl font-bold rounded-lg shadow-xl mb-4"
              >
                👉 ¡Quiero Empezar a Invertir en Bitcoin por $36.800 COP!
              </a>

              <div className="text-sm text-gray-500">🔒 Pago 100% seguro • Garantía de 90 días • Acceso inmediato</div>
            </div>

            <div className="bg-red-600 text-white rounded-lg p-6 mb-8">
              <h3 className="text-xl font-bold mb-2">⏳ ¡No pierdas más tiempo!</h3>
              <p>
                Bitcoin no espera, y cada día que pasa es una oportunidad menos de entrar en el momento correcto. Esta
                oferta promocional es por tiempo limitado - no caigas en promesas de plata fácil o grupos de señales
                caros. ¡El verdadero secreto es el conocimiento!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">¿Por qué confiar en el Mapa del Bitcoin?</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Users className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">+1.311 Estudiantes</h3>
                  <p className="text-sm text-gray-600">Ya transformaron el miedo en confianza</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Expertos</h3>
                  <p className="text-sm text-gray-600">Años de experiencia en el mercado cripto</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <CheckCircle className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">100% Seguro</h3>
                  <p className="text-sm text-gray-600">Aprendé sin preocupaciones</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <TrendingUp className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-bold mb-2">Soporte vía email, telegram y whatsapp</h3>
                  <p className="text-sm text-gray-600">Preguntá cuando lo necesites</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-orange-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Suelo decir que hay dos tipos de personas en el mundo de hoy:
            </h2>
            <p className="text-l mb-8">
              Tipo 1: Los que ven la revolución del Bitcoin sucediendo, pero no toman la decisión y no crean el coraje
              para invertir. Son las personas que, incluso frente a toda la evidencia de valorización y potencial,
              prefieren la inercia. Viven atrapados en la rutina, lamentando oportunidades perdidas, mirando desde
              afuera mientras el futuro financiero se desarrolla para otros. Día tras día, la inseguridad financiera
              persiste, los sueños se quedan en el cajón y la sensación de "haber perdido el tren" se instala,
              condenándolos a una vida de frustración, dependencia y arrepentimiento por no haber actuado cuando
              pudieron.
            </p>
            <p className="text-l mb-8">
              Y Tipo 2: Estas son personas ambiciosas, que quieren más de la vida y no tienen miedo de arriesgarse. Ven
              las oportunidades que Bitcoin ofrece y actúan con inteligencia y coraje. Son los que construyen
              activamente su futuro, garantizan su libertad financiera y realizan sueños que antes parecían imposibles.
              Mientras el Tipo 1 se aferra al pasado, el Tipo 2 está construyendo un portafolio robusto, viajando más,
              teniendo más tiempo para lo que importa y viviendo con la tranquilidad de quienes están en control,
              adelante de su tiempo y cosechando los frutos de sus decisiones audaces e informadas.
            </p>

            <a
              href="https://pay.hotmart.com/P101928600S?off=v8y7l2o9&checkoutMode=10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-center bg-white text-orange-600 hover:bg-gray-100 px-12 py-4 text-xl font-bold rounded-lg shadow-xl mb-6"
            >
              Si Sos Tipo 2 — ¡Hacé Clic y Empezá Tu Viaje en Bitcoin!
            </a>

            <p className="text-orange-100">¡Tomá el control de tu futuro financiero hoy!</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 Mapa del Bitcoin. Todos los derechos reservados.</p>
          <p className="text-sm text-gray-500 mt-2">
            Este curso es educativo. Las inversiones implican riesgos. El rendimiento pasado no garantiza resultados
            futuros.
          </p>
        </div>
      </footer>
    </div>
  )
}
