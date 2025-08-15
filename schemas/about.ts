import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'about',
  title: 'About Section',
  type: 'document',
  __experimental_formPreviewTitle: false,
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'profilePhoto',
      title: 'Profile Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Rich Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Platform Label (e.g. GitHub)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'url',
              title: 'Link URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'iconName',
              title: 'MUI Icon Name (e.g. GitHub, LinkedIn)',
              type: 'string',
              description: 'Use icon names from @mui/icons-material',
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    }),
  ],
})
