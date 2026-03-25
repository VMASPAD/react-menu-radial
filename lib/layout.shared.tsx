import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'vmaspad',
  repo: 'react-menu-radial',
  branch: 'main',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <div className="flex items-center gap-2"><p>Menu Radial</p><img src="/icon.png" alt="Radial Menu" className="w-6 h-6" /></div>,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
