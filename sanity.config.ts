import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'portfolio-v2',

  projectId: 'j7nhmki2',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  document: {
    newDocumentOptions: (prev, {creationContext}) => {
      const schemaType = creationContext?.schemaType
      if (['about', 'skills'].includes(schemaType ?? '')) return []
      return prev
    },
    actions: (prev, {schemaType}) => {
      if (['about', 'skills'].includes(schemaType ?? '')) {
        return prev.filter(
          ({action}) => action && ['update', 'publish', 'discardChanges'].includes(action),
        )
      }
      return prev
    },
  },

  schema: {
    types: schemaTypes,
  },
})
