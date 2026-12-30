import { useState } from 'react'

const FichaCambaDemo = () => {
  const [step, setStep] = useState(1)
  const [center, setCenter] = useState('Centro de Salud Norte')
  const [specialty, setSpecialty] = useState('Medicina General')
  const [slot, setSlot] = useState('08:00')
  const [patient, setPatient] = useState({ name: '', ci: '' })
  const [ticket, setTicket] = useState(null)

  const centers = ['Centro de Salud Norte', 'Centro Plan 3000', 'Posta Villa 1ro de Mayo']
  const specialties = [
    { name: 'Medicina General', quota: '6 cupos' },
    { name: 'Pediatría', quota: '3 cupos' },
    { name: 'Odontología', quota: '4 cupos' },
  ]
  const slots = [
    { time: '08:00', status: 'Disponible' },
    { time: '09:30', status: 'Pocos cupos' },
    { time: '11:00', status: 'Disponible' },
    { time: '14:30', status: 'Disponible' },
  ]

  const confirmBooking = (e) => {
    e.preventDefault()
    if (!patient.name.trim()) return
    setTicket({
      code: `#A-${Math.floor(10 + Math.random() * 89)}`,
      center,
      specialty,
      slot,
      name: patient.name.trim(),
      ci: patient.ci.trim() || 'Por verificar',
    })
    setStep(3)
  }

  const reset = () => {
    setStep(1)
    setTicket(null)
    setPatient({ name: '', ci: '' })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 text-xs border-b border-black/20 dark:border-white/20 pb-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2">
            <span
              className={`w-6 h-6 flex items-center justify-center border font-bold ${
                step === n
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                  : step > n
                  ? 'border-green-600 text-green-600 dark:border-green-400 dark:text-green-400'
                  : 'border-black/40 dark:border-white/40 opacity-50'
              }`}
            >
              {step > n ? '✓' : n}
            </span>
            <span className="hidden sm:inline uppercase tracking-wider text-[11px]">
              {n === 1 ? 'Centro y área' : n === 2 ? 'Horario y datos' : 'Ficha digital'}
            </span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider font-bold mb-2">1. Centro de salud</p>
            <div className="grid sm:grid-cols-3 gap-2">
              {centers.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCenter(c)}
                  className={`p-3 text-left text-xs border transition-colors ${
                    center === c
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                      : 'border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider font-bold mb-2">2. Especialidad</p>
            <div className="grid sm:grid-cols-3 gap-2">
              {specialties.map((sp) => (
                <button
                  key={sp.name}
                  type="button"
                  onClick={() => setSpecialty(sp.name)}
                  className={`p-3 text-left text-xs border transition-colors ${
                    specialty === sp.name
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                      : 'border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
                  }`}
                >
                  <p>{sp.name}</p>
                  <p className="text-[10px] opacity-75 mt-1">{sp.quota}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
          >
            Continuar a horarios →
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={confirmBooking} className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider font-bold mb-2">
              Elige un turno ({center} · {specialty})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {slots.map((s) => (
                <button
                  key={s.time}
                  type="button"
                  onClick={() => setSlot(s.time)}
                  className={`p-2.5 text-center border text-xs ${
                    slot === s.time
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-bold'
                      : 'border-black/40 dark:border-white/40'
                  }`}
                >
                  <p>{s.time}</p>
                  <p className="text-[10px] opacity-75">{s.status}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Nombre del paciente"
              value={patient.name}
              onChange={(e) => setPatient({ ...patient, name: e.target.value })}
              required
              className="px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
            />
            <input
              type="text"
              placeholder="CI (opcional)"
              value={patient.ci}
              onChange={(e) => setPatient({ ...patient, ci: e.target.value })}
              className="px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-2 border border-black/50 dark:border-white/50 text-xs uppercase tracking-wider"
            >
              ← Volver
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
            >
              Confirmar ficha
            </button>
          </div>
        </form>
      )}

      {step === 3 && ticket && (
        <div className="p-5 border-2 border-black dark:border-white bg-gray-50 dark:bg-gray-950 text-center space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-green-600 dark:text-green-400 font-bold">
            ✓ Turno agendado (disponible offline)
          </p>
          <p className="text-4xl font-bold tracking-tight">{ticket.code}</p>
          <p className="text-xs font-semibold">{ticket.center}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {ticket.specialty} · Hoy a las {ticket.slot}
          </p>
          <p className="text-xs">
            Paciente: <strong>{ticket.name}</strong> (CI: {ticket.ci})
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={reset}
              className="px-4 py-2 border border-black dark:border-white text-xs uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              Agendar otro turno
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FichaCambaDemo
