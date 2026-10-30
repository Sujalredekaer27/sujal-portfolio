import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { LuMail, LuPhone, LuMapPin } from 'react-icons/lu'

export const socialLinks = [
  {
    name: 'GitHub',
    handle: 'github.com/Sujalredekaer27',
    url: 'https://github.com/Sujalredekaer27',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/sujal-redekar-3420b635b',
    url: 'https://www.linkedin.com/in/sujal-redekar-3420b635b/',
    icon: FaLinkedin,
  },
  {
    name: 'LeetCode',
    handle: 'leetcode.com/u/sujalredekar2005',
    url: 'https://leetcode.com/u/sujalredekar2005/',
    icon: SiLeetcode,
  },
]

export const emailLink = {
  name: 'Email',
  handle: 'sujalredekar27@gmail.com',
  url: 'mailto:sujalredekar27@gmail.com',
  icon: LuMail,
}

export const phoneLink = {
  name: 'Phone',
  handle: '+91 9657741168',
  url: 'tel:+919657741168',
  icon: LuPhone,
}

export const locationRow = {
  name: 'Location',
  handle: 'Kolhapur, Maharashtra, India',
  url: null,
  icon: LuMapPin,
}
