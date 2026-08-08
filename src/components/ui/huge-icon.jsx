import {
  Alert02Icon as Alert02IconData,
  ArrowLeft01Icon as ArrowLeft01IconData,
  ArrowRight01Icon as ArrowRight01IconData,
  ArrowUpRight01Icon as ArrowUpRight01IconData,
  AtSignIcon as AtSignIconData,
  ChampionIcon as ChampionIconData,
  CheckIcon as CheckIconData,
  ChevronRightIcon as ChevronRightIconData,
  CommandIcon as CommandIconData,
  Copy01Icon as Copy01IconData,
  File02Icon as File02IconData,
  Folder01Icon as Folder01IconData,
  FolderOpenIcon as FolderOpenIconData,
  GithubIcon as GithubIconData,
  GlobalIcon as GlobalIconData,
  GraduationCapIcon as GraduationCapIconData,
  Home01Icon as Home01IconData,
  Idea01Icon as Idea01IconData,
  InformationCircleIcon as InformationCircleIconData,
  Link01Icon as Link01IconData,
  Linkedin01Icon as Linkedin01IconData,
  Mail01Icon as Mail01IconData,
  Navigation03Icon as Navigation03IconData,
  News01Icon as News01IconData,
  PencilEdit01Icon as PencilEdit01IconData,
  RssIcon as RssIconData
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { forwardRef } from 'react'

/**
 * @param {import('@hugeicons/react').IconSvgElement} icon
 * @param {string} displayName
 */
function createHugeIcon(icon, displayName) {
  const Icon = forwardRef(function Icon(
    /** @type {import('@hugeicons/react').HugeiconsProps} */ { strokeWidth = 1.7, ...props },
    /** @type {import('react').ForwardedRef<SVGSVGElement>} */ ref
  ) {
    return <HugeiconsIcon ref={ref} icon={icon} strokeWidth={strokeWidth} {...props} />
  })
  Icon.displayName = displayName
  return Icon
}

export const AlertIcon = createHugeIcon(Alert02IconData, 'AlertIcon')
export const ArrowLeftIcon = createHugeIcon(ArrowLeft01IconData, 'ArrowLeftIcon')
export const ArrowRightIcon = createHugeIcon(ArrowRight01IconData, 'ArrowRightIcon')
export const ArrowUpRightIcon = createHugeIcon(ArrowUpRight01IconData, 'ArrowUpRightIcon')
export const AtSignIcon = createHugeIcon(AtSignIconData, 'AtSignIcon')
export const CheckIcon = createHugeIcon(CheckIconData, 'CheckIcon')
export const ChevronRightIcon = createHugeIcon(ChevronRightIconData, 'ChevronRightIcon')
export const CommandIcon = createHugeIcon(CommandIconData, 'CommandIcon')
export const CopyIcon = createHugeIcon(Copy01IconData, 'CopyIcon')
export const FileIcon = createHugeIcon(File02IconData, 'FileIcon')
export const FileTextIcon = createHugeIcon(File02IconData, 'FileTextIcon')
export const FolderIcon = createHugeIcon(Folder01IconData, 'FolderIcon')
export const FolderOpenIcon = createHugeIcon(FolderOpenIconData, 'FolderOpenIcon')
export const GithubIcon = createHugeIcon(GithubIconData, 'GithubIcon')
export const GlobeIcon = createHugeIcon(GlobalIconData, 'GlobeIcon')
export const GraduationCapIcon = createHugeIcon(GraduationCapIconData, 'GraduationCapIcon')
export const HomeIcon = createHugeIcon(Home01IconData, 'HomeIcon')
export const InfoIcon = createHugeIcon(InformationCircleIconData, 'InfoIcon')
export const LightbulbIcon = createHugeIcon(Idea01IconData, 'LightbulbIcon')
export const LinkIcon = createHugeIcon(Link01IconData, 'LinkIcon')
export const LinkedinIcon = createHugeIcon(Linkedin01IconData, 'LinkedinIcon')
export const MailIcon = createHugeIcon(Mail01IconData, 'MailIcon')
export const NavigationIcon = createHugeIcon(Navigation03IconData, 'NavigationIcon')
export const NewspaperIcon = createHugeIcon(News01IconData, 'NewspaperIcon')
export const PencilLineIcon = createHugeIcon(PencilEdit01IconData, 'PencilLineIcon')
export const RssIcon = createHugeIcon(RssIconData, 'RssIcon')
export const TrophyIcon = createHugeIcon(ChampionIconData, 'TrophyIcon')
