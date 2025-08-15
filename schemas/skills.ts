import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'skills',
  title: 'Skills Logos',
  type: 'document',
  fields: [
    defineField({
      name: 'icons',
      title: 'Skill Icons',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (Rule) => Rule.required().min(3).max(50),
    }),
  ],
})
