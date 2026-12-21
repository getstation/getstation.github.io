export const URL = {
  features: '/features',
  pressKit: '/press',
  team: '/team',
  devsAndPartners: '/developers-and-partners',
};

export const APP_VERSION = '4.1.0';

const RELEASES_URL = 'https://github.com/getstation/desktop-app/releases/latest';
const DOWNLOAD_BASE_URL = `${RELEASES_URL}/download/Station-v${APP_VERSION}`;

export const DOWNLOAD = {
  data: {
    button_text: 'Download for free',
    button_url: { url: RELEASES_URL },
    button_url_mobile: { url: RELEASES_URL },
    plateform_list: [
      {
        type: 'apple',
        url: {
          url: `${DOWNLOAD_BASE_URL}-mac-arm64.dmg`
        }
      },
      {
        type: 'windows',
        url: {
          url:`${DOWNLOAD_BASE_URL}-win-x64.exe`
        }
      },
      {
        type: 'linux',
        url: {
          url: `${DOWNLOAD_BASE_URL}-linux-x86_64.AppImage`
        }
      },
    ],
  },
};
