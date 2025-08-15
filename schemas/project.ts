import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortTitle',
      title: 'Short Title / Tagline',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug (for URL)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Project Image (Single Source)',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'createdBy',
      title: 'Created By',
      type: 'string',
      initialValue: 'Rohit Madas',
    }),
    defineField({
      name: 'date',
      title: 'Created Date',
      type: 'datetime',
    }),
    defineField({
      name: 'description',
      title: 'Project Description',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})
