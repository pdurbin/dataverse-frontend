import { createSandbox, SinonSandbox } from 'sinon'
import { DataverseVersionMother } from '../../../info/domain/models/DataverseVersionMother'
import { FooterMother } from './FooterMother'
import { Footer } from '../../../../../src/sections/layout/footer/Footer'
import { applyTestAppConfig } from '../../../../support/bootstrapAppConfig'
import type { AppConfig } from '@/config'
import { DataverseInfoMockRepository } from '@/stories/shared-mock-repositories/info/DataverseInfoMockRepository'
import { spaVersion } from '@/version/spaVersion'
import { DataverseInfoRepository } from '@/info/domain/repositories/DataverseInfoRepository'
import { FunQuoteMother } from '../../../info/domain/models/FunQuoteMother'

describe('Footer component', () => {
  const sandbox: SinonSandbox = createSandbox()
  const testVersion = DataverseVersionMother.create()
  const currentYear = new Date().getFullYear().toString()
  const defaultFooterEnv = Cypress.env('footer') as AppConfig['footer']

  afterEach(() => {
    Cypress.env('footer', defaultFooterEnv)
    applyTestAppConfig()
  })

  it('should render footer content', () => {
    cy.customMount(FooterMother.withDataverseVersion(sandbox, testVersion))

    cy.contains(`Copyright © ${currentYear}, The President & Fellows of Harvard College`).should(
      'exist'
    )
    cy.findByText('Privacy Policy').should('exist')
    cy.findByAltText('The Dataverse Project logo').should('exist')
    cy.findByText(testVersion).should('exist')
    cy.findByText(`frontend version: ${spaVersion}`).should('exist')
  })

  it('should call dataverseInfoRepository.getVersion on mount', () => {
    const dataverseInfoRepository = new DataverseInfoMockRepository()
    sandbox.spy(dataverseInfoRepository, 'getVersion')

    cy.customMount(<Footer dataverseInfoRepository={dataverseInfoRepository} />)

    /* eslint-disable-next-line @typescript-eslint/unbound-method */
    cy.wrap(dataverseInfoRepository.getVersion).should('have.been.called')
  })

  it('should show the fun quote and its author at the bottom', () => {
    const funQuote = FunQuoteMother.create()
    cy.customMount(FooterMother.withDataverseVersion(sandbox, testVersion))

    cy.findByText(`\u201C${funQuote.quote}\u201D`).should('exist')
    cy.findByText(`\u2014 ${funQuote.author}`).should('exist')
    cy.get('footer figure').should('be.visible')
  })

  it('should show no quote when the backend has none', () => {
    const dataverseInfoRepository: DataverseInfoRepository = {} as DataverseInfoRepository
    dataverseInfoRepository.getVersion = sandbox.stub().resolves(testVersion)
    dataverseInfoRepository.getFunQuote = sandbox.stub().rejects(new Error('Not found'))

    cy.customMount(<Footer dataverseInfoRepository={dataverseInfoRepository} />)

    cy.findByText(testVersion).should('exist')
    cy.get('footer figure').should('not.exist')
  })

  it('should still render when getting the quote throws synchronously', () => {
    const dataverseInfoRepository: DataverseInfoRepository = {} as DataverseInfoRepository
    dataverseInfoRepository.getVersion = sandbox.stub().resolves(testVersion)
    dataverseInfoRepository.getFunQuote = sandbox
      .stub()
      .throws(new TypeError("Cannot read properties of undefined (reading 'execute')"))

    cy.customMount(<Footer dataverseInfoRepository={dataverseInfoRepository} />)

    cy.findByText(testVersion).should('exist')
    cy.get('footer figure').should('not.exist')
  })

  it('should fall back to Dataverse Project when copyright holder is not configured', () => {
    Cypress.env('footer', { privacyPolicyUrl: defaultFooterEnv?.privacyPolicyUrl })
    applyTestAppConfig()

    cy.customMount(FooterMother.withDataverseVersion(sandbox, testVersion))

    cy.contains(`Copyright © ${currentYear}, Dataverse Project`).should('exist')
  })

  it('should open privacy policy link in new tab', () => {
    cy.customMount(FooterMother.withDataverseVersion(sandbox))

    cy.findByText('Privacy Policy')
      .should('have.attr', 'href', defaultFooterEnv?.privacyPolicyUrl)
      .and('have.attr', 'target', '_blank')
  })
})
