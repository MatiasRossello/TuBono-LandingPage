import { useEffect, useRef, useState } from 'react'
import { Check, FileText, PenLine, RotateCcw, X } from 'lucide-react'

export default function Demo({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [disagree, setDisagree] = useState(false)
  const [reason, setReason] = useState('')
  const [signed, setSigned] = useState(false)
  const decision = disagree ? 'En disconformidad' : 'De conformidad'
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  useEffect(() => {
    title.current?.focus()
  }, [signed])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="demo-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}
    >
      <div className="demo">
        <div className="demo-top">
          <span>Demo interactiva</span>
          <button aria-label="Cerrar demo" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <h2 id="demo-title" tabIndex={-1} ref={title}>
          {signed ? 'Firma simulada' : 'Tu recibo de sueldo'}
        </h2>
        <p>Ejemplo con datos ficticios. No se envía ni se guarda información.</p>
        <div className="payslip">
          <div className="file">
            <FileText />
            <div>
              Noviembre 2026<small>Lucía Pérez · Legajo 024</small>
            </div>
          </div>
          <dl>
            <div>
              <dt>Haberes</dt>
              <dd>$ 1.500.000</dd>
            </div>
            <div>
              <dt>Descuentos</dt>
              <dd>− $ 255.000</dd>
            </div>
            <div>
              <dt>Neto a cobrar</dt>
              <dd>$ 1.245.000</dd>
            </div>
          </dl>
        </div>
        {signed ? (
          <>
            <div className="result">
              <span className="success">
                <Check />
              </span>
              <div>
                {decision}
                <small>
                  {disagree ? 'Motivo registrado en la demo' : 'Tu recibo figura como firmado'}
                </small>
              </div>
            </div>
            {disagree && <blockquote>{reason.trim()}</blockquote>}
            <button
              className="btn"
              onClick={() => {
                setDisagree(false)
                setReason('')
                setSigned(false)
              }}
            >
              <RotateCcw /> Probar de nuevo
            </button>
          </>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setSigned(true)
            }}
          >
            <fieldset>
              <legend>¿Cómo querés firmar?</legend>
              <label>
                <input
                  type="radio"
                  name="decision"
                  checked={!disagree}
                  onChange={() => setDisagree(false)}
                />
                De conformidad
              </label>
              <label>
                <input
                  type="radio"
                  name="decision"
                  checked={disagree}
                  onChange={() => setDisagree(true)}
                />
                En disconformidad
              </label>
            </fieldset>
            {disagree && (
              <label className="reason">
                Motivo
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  maxLength={300}
                  placeholder="Ejemplo: faltan horas extra"
                  rows={2}
                />
              </label>
            )}
            <button className="btn" disabled={disagree && !reason.trim()}>
              <PenLine /> Simular firma
            </button>
          </form>
        )}
      </div>
    </dialog>
  )
}
