
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { House as HomeIcon, Camera } from 'lucide-react'

import { schemaTypes } from './schemaTypes'
import Home from './tools/home'
import Photography from './tools/photography'

export default defineConfig({
  name: 'default',
  title: 'Asenet Monte — Studio',

  projectId: 'qdkijbnj',
  dataset: 'production',

  tools: [
    {
      name: 'inicio',
      title: 'Inicio',
      icon: HomeIcon,
      component: Home,
    },
    {name: 'fotografia', title: 'Fotografía', icon: Camera, component: Photography},
  ],

  plugins: [
    structureTool({
      title: 'Contenido',
      structure: S => S.list().title('Contenido').items(S.documentTypeListItems().filter(item => item.getId() !== 'photographyPage')),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
