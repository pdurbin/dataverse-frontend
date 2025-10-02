import { useTranslation } from 'react-i18next'
import { Dropdown } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { DropdownButton } from '@iqss/dataverse-design-system'
import { PlusLg } from 'react-bootstrap-icons'
import { RouteWithParams } from '../../Route.enum'
import styles from './AddDataActionsButton.module.scss'
import {
  DatasetType,
  getDatasetAvailableDatasetTypes,
  ReadError
} from '@iqss/dataverse-client-javascript'
import { useCallback, useEffect, useState } from 'react'
import { JSDataverseReadErrorHandler } from '@/shared/helpers/JSDataverseReadErrorHandler'

interface AddDataActionsButtonProps {
  collectionId: string
  canAddCollection: boolean
  canAddDataset: boolean
}

interface DropdownItem {
  name: string
  route: string
  enabled: boolean
}

export default function AddDataActionsButton({
  collectionId,
  canAddCollection,
  canAddDataset
}: AddDataActionsButtonProps) {
  const { t } = useTranslation('header')

  const createCollectionRoute = RouteWithParams.CREATE_COLLECTION(collectionId)
  const createDatasetRoute = RouteWithParams.CREATE_DATASET(collectionId)
  // modeled off setDatasetTemplates
  const [extraDropdownItems, setExtraDropdownItems] = useState<DropdownItem[]>([])

  const fetchDatasetTypes = useCallback(async () => {
    try {
      const extraItems: DropdownItem[] = []
      getDatasetAvailableDatasetTypes.execute().then((datasetTypes: DatasetType[]) => {
        datasetTypes.forEach((datasetType: DatasetType) => {
          if (datasetType.name === 'dataset') {
            // We skip "dataset" because we hard-code it to appear at the top.
            // Other dataset types will appear below it.
            return
          }
          extraItems.push({
            name: datasetType.name,
            // Because these are dataset types they use the dataset route and dataset permission.
            route: `${createDatasetRoute}?datasetType=${datasetType.name}`,
            enabled: canAddDataset
          })
        })
        setExtraDropdownItems(extraItems)
      })
    } catch (err) {
      if (err instanceof ReadError) {
        const error = new JSDataverseReadErrorHandler(err)
        const formattedError =
          error.getReasonWithoutStatusCode() ?? /* istanbul ignore next */ error.getErrorMessage()
        console.log('error fetching dataset types', formattedError)
      } else {
        console.log('error fetching dataset types', err)
      }
    }
  }, [createDatasetRoute, canAddDataset])

  useEffect(() => {
    void fetchDatasetTypes()
  }, [fetchDatasetTypes])

  const renderDropdownItems = (dropdownItems: DropdownItem[]) => {
    return [
      <Dropdown.Item
        key="collection"
        to={createCollectionRoute}
        as={Link}
        disabled={!canAddCollection}>
        {t('navigation.newCollection')}
      </Dropdown.Item>,
      <Dropdown.Item key="dataset" to={createDatasetRoute} as={Link} disabled={!canAddDataset}>
        {t('navigation.newDataset')}
      </Dropdown.Item>,
      ...dropdownItems.map((item) => (
        <Dropdown.Item key={item.name} to={item.route} as={Link} disabled={!item.enabled}>
          {/* We capitalize the name because we have modified public/locales/en/header.json to include "newReview: New Review" specifically for the "review" dataset type but what about "software" and "workflow" or others we can't even predict? Should the API return the type in right language? Or should we continue to add types we think we'll want to support in header.json? */}
          {t(`navigation.new${item.name.charAt(0).toUpperCase() + item.name.slice(1)}`)}
        </Dropdown.Item>
      ))
    ]
  }

  return (
    <DropdownButton
      id={'addDataBtn'}
      title={t('navigation.addData')}
      variant="secondary"
      icon={<PlusLg className={styles.icon} />}>
      {renderDropdownItems(extraDropdownItems)}
    </DropdownButton>
  )
}
