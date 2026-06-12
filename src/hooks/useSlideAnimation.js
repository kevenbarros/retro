import { useGSAP } from '@gsap/react'

// Roda a timeline de conteúdo de um slide sempre que ele fica ativo,
// e reverte (volta ao estado inicial) quando sai de cena — para tocar de novo
// na próxima visita. `build` cria as animações; o useGSAP coleta tudo p/ limpeza.
export function useSlideAnimation(scope, active, build) {
  useGSAP(
    () => {
      if (!active) return
      build()
    },
    { scope, dependencies: [active], revertOnUpdate: true }
  )
}
