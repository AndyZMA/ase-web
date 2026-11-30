
import { defineType, defineField, defineArrayMember } from 'sanity'

const collection = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'image',
        fields: [
          defineField({
            name: 'alt',
            title: 'Texto alternativo',
            type: 'string',
            validation: (rule) => rule.required(),
          }),
        ],
        validation: (rule) => rule.required().assetRequired(),
      }),
    ],
    validation: (rule) => rule.required().min(1),
  })

export const photographyPage = defineType({
  name: 'photographyPage',
  title: 'Fotografía',
  type: 'document',

  fields: [
    collection('hero', 'Carrusel principal'),
    collection('archive', 'Archivo visual'),
  ],

  preview: {
    prepare: () => ({
      title: 'Fotografía',
      subtitle: 'Carrusel y archivo visual',
    }),
  },
})
