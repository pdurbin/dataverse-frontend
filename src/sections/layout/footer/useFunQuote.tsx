import { useEffect, useState } from 'react'
import { DataverseInfoRepository } from '../../../info/domain/repositories/DataverseInfoRepository'
import { FunQuote } from '../../../info/domain/models/FunQuote'
import { getFunQuote } from '../../../info/domain/useCases/getFunQuote'

export function useFunQuote(repository: DataverseInfoRepository) {
  const [funQuote, setFunQuote] = useState<FunQuote>()

  useEffect(() => {
    // Promise.resolve().then() also catches a synchronous throw, such as a client
    // package without getFunQuote. Either way the footer just shows no quote.
    Promise.resolve()
      .then(() => getFunQuote(repository))
      .then((funQuote: FunQuote) => setFunQuote(funQuote))
      .catch(() => setFunQuote(undefined))
  }, [repository])

  return { funQuote }
}
