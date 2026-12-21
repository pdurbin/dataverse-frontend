import { FunQuote } from '../../../../../src/info/domain/models/FunQuote'

export class FunQuoteMother {
  static create(props?: Partial<FunQuote>): FunQuote {
    return {
      quote:
        'I often think about how lucky we all were that the best stuff came out when we were the most impressionable.',
      author: 'Pablo Hidalgo',
      ...props
    }
  }
}
