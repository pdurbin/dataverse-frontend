import { DataverseInfoRepository } from '../repositories/DataverseInfoRepository'
import { FunQuote } from '../models/FunQuote'

export function getFunQuote(dataverseInfoRepository: DataverseInfoRepository): Promise<FunQuote> {
  return dataverseInfoRepository.getFunQuote()
}
