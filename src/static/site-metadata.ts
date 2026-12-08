interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const getBasePath = () => {
  const baseUrl = import.meta.env.BASE_URL;
  return baseUrl === '/' ? '' : baseUrl;
};

const data: ISiteMetadataResult = {
  siteTitle: 'Running Page',
  siteUrl: 'https://yifeigit.github.io/running_page/',
  logo: `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/images/running-avatar.jpg`,
  description: 'Personal running page',
  navLinks: [
    {
      name: 'Summary',
      url: `${getBasePath()}/summary`,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/yifeigit/running_page',
    },
    {
      name: 'About',
      url: 'https://github.com/yifeigit/running_page/blob/master/README-CN.md',
    },
  ],
};

export default data;
