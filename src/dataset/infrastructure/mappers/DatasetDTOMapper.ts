import { DatasetDTO } from '../../domain/useCases/DTOs/DatasetDTO'
import {
  DatasetDTO as JSDatasetDTO,
  DatasetMetadataBlockValuesDTO as JSMetadataBlocksDTO
} from '@iqss/dataverse-client-javascript'
import { defaultLicense } from '../../domain/models/Dataset'

export class DatasetDTOMapper {
  public static toJSDatasetDTO(dataset: DatasetDTO): JSDatasetDTO {
    console.log('toJSDatasetDTO dataset: ', dataset)
    console.log('toJSDatasetDTOdataset.datasetType: ', dataset.datasetType)
    return {
      license: defaultLicense,
      datasetType: dataset.datasetType,
      // datasetType: 'trash',
      metadataBlockValues: dataset.metadataBlocks as JSMetadataBlocksDTO[]
    }
  }
}
