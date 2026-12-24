import { defineField, defineType } from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name (English)',
      type: 'string',
      validation: (rule) => rule.required()
    }),
    defineField({
      name: 'nameAr',
      title: 'Name (Arabic)',
      type: 'string'
    }),
    defineField({
      name: 'description',
      title: 'Description (English)',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'descriptionAr',
      title: 'Description (Arabic)',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'price',
      title: 'Price (AED)',
      type: 'number',
      validation: (rule) => rule.required().min(0)
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (rule) => rule.required()
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'tag',
      title: 'Tag',
      type: 'string',
      options: {
        list: [
          { title: 'Signature', value: 'Signature' },
          { title: 'Iced', value: 'Iced' },
          { title: 'Hot', value: 'Hot' }
        ]
      }
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Home Page',
      type: 'boolean',
      initialValue: false
    })
  ]
})
