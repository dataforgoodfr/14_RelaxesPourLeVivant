import router from '@adonisjs/core/services/router'
import env from './env.ts'

if (env.get('NODE_ENV') === 'development') {
  router
    .group(() => {
      // fake auth objects: each navbar variant renders the same whatever the current session
      const visitor = { check: async () => false, user: null }
      const member = { check: async () => true, user: { email: 'demo@example.org' } }
      const demoNavbar = {
        analyses: [
          { id: 1, titre: 'Analyse de démonstration' },
          { id: 2, titre: 'Seconde analyse de démonstration' },
        ],
      }
      const navbarVariants = {
        visitor: { label: 'Visiteur', props: { auth: visitor } },
        visitorCream: {
          label: 'Visiteur – fond crème (pages comme l’accueil)',
          props: { auth: visitor, navbarTheme: 'cream' },
        },
        member: {
          label: 'Membre connecté – « Rechercher une audience » actif',
          props: { auth: member, navbar: demoNavbar, currentPath: '/audiences' },
        },
        memberDark: {
          label: 'Membre connecté – thème sombre',
          props: { auth: member, navbar: demoNavbar, navbarTheme: 'dark' },
        },
      }

      router.on('/design').render('design_system/design_system', { navbarVariants })
      router.on('/design/navbar').render('design_system/navbar_preview', { navbarVariants })
    })
    .prefix('/dev')
}
