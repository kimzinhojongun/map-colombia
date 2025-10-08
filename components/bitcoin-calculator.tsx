"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"

// 1. IMPORTACIONES NECESARIAS para react-datepicker
import DatePicker, { registerLocale } from "react-datepicker"
import { es } from "date-fns/locale"
import "react-datepicker/dist/react-datepicker.css"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, TrendingUp, TrendingDown, Calculator, AlertCircle, Info } from "lucide-react"
import { calculateBitcoinInvestment } from "@/app/actions/bitcoin"
import { format } from "date-fns"

// 2. REGISTRAR EL IDIOMA ESPAÑOL
registerLocale("es", es)

interface CalculatorResult {
  initialValue: number
  btcAmount: number
  finalValue: number
  profit: number
  profitPercentage: number
  initialPrice: number
  currentPrice: number
  periodInDays: number
  chartData: PriceData[]
}

interface PriceData {
  price: number
  date: string
  timestamp: number
}

export function BitcoinCalculator() {
  const [amount, setAmount] = useState<string>("")
  // 3. CAMBIAR EL ESTADO de la fecha para que almacene un objeto Date
  const [investmentDate, setInvestmentDate] = useState<Date | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CalculatorResult | null>(null)
  const [error, setError] = useState<string>("")
  const [chartData, setChartData] = useState<PriceData[]>([])

  const chartRef = useRef<HTMLCanvasElement>(null)
  const chartInstanceRef = useRef<any>(null)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatBTC = (value: number) => {
    return value.toFixed(8) + " BTC"
  }

  const formatDate = (date: Date) => {
    // Usar el local en español para mostrar el formato de fecha largo
    return format(date, "d 'de' MMMM 'de' yyyy", { locale: es })
  }

  const validateInputs = (investmentAmount: number, date: Date | null): string | null => {
    if (!investmentAmount || investmentAmount <= 0) {
      return "Por favor ingresá un monto válido para invertir (mayor a $0 COP)."
    }

    if (!date) {
      return "Por favor seleccioná una fecha de inversión."
    }

    const currentDate = new Date()
    const minDate = new Date("2010-07-17")

    if (isNaN(date.getTime())) {
      return "Fecha de inversión inválida."
    }
    if (date > currentDate) {
      return "La fecha de inversión no puede ser en el futuro."
    }
    if (date < minDate) {
      return `Datos históricos disponibles solo desde ${formatDate(minDate)}.`
    }

    return null
  }

  const calculateInvestment = async () => {
    setError("")
    setResult(null)
    setLoading(true)
    setChartData([])

    try {
      const investmentAmount = Number.parseFloat(amount.replace(/[^\d.,]/g, "").replace(",", "."))
      const investmentAmountUSD = investmentAmount / 4000

      const validationError = validateInputs(investmentAmount, investmentDate)
      if (validationError) {
        throw new Error(validationError)
      }

      // Asegurarse de que la fecha existe antes de formatearla
      if (!investmentDate) {
        throw new Error("La fecha de inversión no fue seleccionada.")
      }
      // 4. Formatear la fecha a 'yyyy-MM-dd' para la llamada a la API
      const formattedDateForAPI = format(investmentDate, "yyyy-MM-dd")

      const { result: calculationResult, error: serverError } = await calculateBitcoinInvestment(
        investmentAmountUSD,
        formattedDateForAPI,
      )

      if (serverError) {
        throw new Error(serverError)
      }

      if (calculationResult) {
        const resultInCOP = {
          ...calculationResult,
          initialValue: calculationResult.initialValue * 4000,
          finalValue: calculationResult.finalValue * 4000,
          profit: calculationResult.profit * 4000,
          initialPrice: calculationResult.initialPrice * 4000,
          currentPrice: calculationResult.currentPrice * 4000,
          chartData: calculationResult.chartData.map((d) => ({
            ...d,
            price: d.price * 4000,
          })),
        }
        setResult(resultInCOP)
        setChartData(resultInCOP.chartData)
      } else {
        throw new Error("No se pudo obtener el resultado del cálculo.")
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Error desconocido al calcular la inversión"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (chartData.length === 2 && chartRef.current && result) {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy()
      }

      const ctx = chartRef.current.getContext("2d")
      if (!ctx) return

      const loadChart = async () => {
        try {
          const Chart = (await import("chart.js/auto")).default

          const initialChartValue = chartData[0].price
          const finalChartValue = chartData[1].price

          const minPrice = Math.min(initialChartValue, finalChartValue)
          const maxPrice = Math.max(initialChartValue, finalChartValue)
          const priceRange = maxPrice - minPrice

          chartInstanceRef.current = new Chart(ctx, {
            type: "line",
            data: {
              labels: chartData.map((d) => d.date),
              datasets: [
                {
                  label: "Valor de Inversión (COP)",
                  data: chartData.map((d) => d.price),
                  borderColor: "#f97316",
                  backgroundColor: "rgba(249, 115, 22, 0.1)",
                  borderWidth: 2,
                  fill: true,
                  tension: 0,
                  pointBackgroundColor: "#f97316",
                  pointBorderColor: "#ffffff",
                  pointBorderWidth: 2,
                  pointRadius: 5,
                  pointHoverRadius: 8,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                  titleColor: "#ffffff",
                  bodyColor: "#ffffff",
                  borderColor: "#f97316",
                  borderWidth: 1,
                  callbacks: {
                    label: (context) => `Valor: ${formatCurrency(context.parsed.y)}`,
                  },
                },
              },
              scales: {
                x: {
                  display: true,
                  title: { display: true, text: "Fecha", color: "#6b7280" },
                  ticks: { color: "#6b7280" },
                  grid: { color: "rgba(107, 114, 128, 0.1)" },
                },
                y: {
                  display: true,
                  title: { display: true, text: "Valor (COP)", color: "#6b7280" },
                  ticks: { color: "#6b7280", callback: (value) => formatCurrency(Number(value)) },
                  grid: { color: "rgba(107, 114, 128, 0.1)" },
                  min: minPrice - priceRange * 0.1,
                  max: maxPrice + priceRange * 0.1,
                },
              },
              interaction: { intersect: false, mode: "index" },
            },
          })
        } catch (chartError) {
          console.warn("Error cargando Chart.js:", chartError)
        }
      }
      loadChart()
    }
    return () => {
      if (chartInstanceRef.current) chartInstanceRef.current.destroy()
    }
  }, [chartData, result])

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value.replace(/[^0-9,.]/g, "").replace(",", "."))
  }

  const handleDateChange = (date: Date | null) => {
    setInvestmentDate(date)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading && amount && investmentDate) {
      calculateInvestment()
    }
  }

  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-8">
      <h3 className="text-2xl font-bold text-blue-800 mb-6 text-center flex items-center justify-center gap-2">
        <Calculator className="w-6 h-6" /> Si hubieras invertido en Bitcoin la primera vez que escuchaste sobre él —
        ¿cuándo fue eso? Corré la simulación para ver cuánto dejaste pasar...
      </h3>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form */}
        <Card className="bg-white shadow-lg">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="investmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Ingresá el mes/año — en promedio — cuando escuchaste por primera vez sobre él*
                </label>
                {/* 5. REEMPLAZAR EL INPUT NATIVO CON EL COMPONENTE DatePicker */}
                <DatePicker
                  id="investmentDate"
                  selected={investmentDate}
                  onChange={handleDateChange}
                  dateFormat="MMMM 'de' yyyy"
                  showMonthYearPicker
                  locale="es"
                  minDate={new Date("2010-07-17")}
                  maxDate={new Date()}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  disabled={loading}
                  required
                  placeholderText="Seleccioná mes y año"
                />
              </div>

              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                  Monto hipotético que habrías invertido (COP)*
                </label>
                <input
                  id="amount"
                  type="text"
                  inputMode="decimal"
                  value={amount}
                  onChange={handleAmountChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Ej: 4.000.000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  disabled={loading}
                  required
                />
              </div>

              <Button
                onClick={calculateInvestment}
                disabled={loading || !amount.trim() || !investmentDate}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-md font-medium transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Calculando...
                  </>
                ) : (
                  "Simular Inversión"
                )}
              </Button>

              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium mb-1">Cómo funciona:</p>
                    <p>• Calculamos cuánto Bitcoin habrías comprado en la fecha indicada.</p>
                    <p>• Lo comparamos con el valor actual del Bitcoin.</p>
                    <p>• Mostramos tu ganancia o pérdida hipotética.</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="bg-white shadow-lg">
          <CardContent className="p-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
                <div className="flex items-center gap-2 text-red-800">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-medium">Error</span>
                </div>
                <p className="text-red-700 mt-1 text-sm">{error}</p>
              </div>
            )}

            {/* 6. AÑADIR CONDICIÓN para asegurarse que investmentDate no es nulo al mostrar resultados */}
            {result && investmentDate && (
              <div className="space-y-4">
                <h4 className="font-bold text-lg text-gray-800 mb-4">Resultados de la Simulación</h4>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-gray-600 text-xs">Monto Invertido</div>
                    <div className="font-bold text-lg">{formatCurrency(result.initialValue)}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-gray-600 text-xs">BTC Comprado</div>
                    <div className="font-bold text-lg">{formatBTC(result.btcAmount)}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-gray-600 text-xs">Precio Inicial BTC</div>
                    <div className="font-bold">{formatCurrency(result.initialPrice)}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-gray-600 text-xs">Precio Actual BTC</div>
                    <div className="font-bold">{formatCurrency(result.currentPrice)}</div>
                  </div>
                </div>

                <div
                  className={`p-4 rounded-lg border-2 ${result.profit >= 0 ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">Valor Final</div>
                      <div className="font-bold text-xl">{formatCurrency(result.finalValue)}</div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`flex items-center justify-end gap-1 ${result.profit >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {result.profit >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                        <span className="font-bold">
                          {result.profit >= 0 ? "+" : ""}
                          {formatCurrency(result.profit)}
                        </span>
                      </div>
                      <div className={`text-sm ${result.profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                        ({result.profitPercentage >= 0 ? "+" : ""}
                        {result.profitPercentage.toFixed(2)}%)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded">
                  <p>
                    <strong>Período:</strong> {result.periodInDays} días
                  </p>
                  <p>
                    <strong>Fecha inicial:</strong> {formatDate(investmentDate)}
                  </p>
                  <p>
                    <strong>Fecha actual:</strong> {formatDate(new Date())}
                  </p>
                  <p>
                    <strong>Fuente de Datos:</strong> CryptoCompare API
                  </p>
                </div>
              </div>
            )}

            {!result && !error && !loading && (
              <div className="text-center text-gray-500 py-8">
                <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Completá los campos y hacé clic en "Simular Inversión"</p>
                <p className="text-xs text-gray-400 mt-2">Simulá el retorno de una inversión en Bitcoin.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      {chartData.length === 2 && result && (
        <Card className="mt-8 bg-white shadow-lg">
          <CardContent className="p-6">
            <h4 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> Proyección Lineal de Inversión
            </h4>
            <div className="h-64 relative">
              <canvas ref={chartRef} className="w-full h-full"></canvas>
            </div>
            <div className="mt-4 text-sm text-gray-600 text-center bg-gray-50 p-3 rounded">
              <p>
                Este gráfico muestra una proyección lineal simple entre el valor en la fecha de inversión y el valor
                actual.
              </p>
              <p>
                <strong>Período:</strong> {result.periodInDays} días • <strong>Fuente de Datos:</strong> CryptoCompare
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Legal Notice */}
      <div className="mt-8 text-xs text-gray-500 text-center bg-white p-4 rounded-lg border">
        <p>
          <strong>⚠️ Aviso Legal:</strong> Esta es una simulación con fines educativos, basada en datos históricos de
          CryptoCompare.
        </p>
      </div>
    </div>
  )
}
