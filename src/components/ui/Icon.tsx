import React from "react";
import {
  ChevronDown,
  Download,
  Info,
  CheckCircle,
  BookOpen,
  Coffee,
  GraduationCap,
  CreditCard,
  ShoppingBag,
  Camera,
  FileText,
  Calendar,
  X,
  Folder,
  Layers,
  Settings,
  History,
  Gift,
  Zap,
  Bug,
  ArrowRightLeft,
  LogOut,
} from "lucide-react";
import Image from "next/image";

import MainstackLogo from "../../../public/assets/icons/mainstack-logo.svg";
import HomeIcon from "../../../public/assets/icons/home-icon.svg";
import AppsIcon from "../../../public/assets/icons/apps-icon.svg";
import AnalyticsIcon from "../../../public/assets/icons/analytics-icon.svg";
import CRMIcon from "../../../public/assets/icons/crm-icon.svg";
import ChatIcon from "../../../public/assets/icons/chat-icon.svg";
import CloseIcon from "../../../public/assets/icons/close-icon.svg";
import MenuIcon from "../../../public/assets/icons/menu-icon.svg";
import UpIcon from "../../../public/assets/icons/up-icon.svg";
import DownIcon from "../../../public/assets/icons/down-icon.svg";
import StoreIcon from "../../../public/assets/icons/store-icon.svg";
import Notification from "../../../public/assets/icons/notification.svg";
import InvoiceIcon from "../../../public/assets/icons/invoice-icon.svg";
import LinkInMyBio from "../../../public/assets/icons/linkInMyBio.svg";
import MediaKitIcon from "../../../public/assets/icons/mediaKit-icon.svg";
import RevenueIcon from "../../../public/assets/icons/revenue-icon.svg";
import ReceiptIcon from "../../../public/assets/icons/receipt-icon.svg";

interface IconProps {
  size?: number;
  className?: string;
}

export const Icons = {
  MainstackLogo: (props: IconProps) => (
    <Image {...props} src={MainstackLogo} alt="Mainstack Logo" />
  ),
  Home: (props: IconProps) => (
    <Image {...props} src={HomeIcon} alt="Home Icon" />
  ),
  Analytics: (props: IconProps) => (
    <Image {...props} src={AnalyticsIcon} alt="Analytics Icon" />
  ),
  Revenue: (props: IconProps) => (
    <Image {...props} src={RevenueIcon} alt="Revenue Icon" />
  ),
  CRM: (props: IconProps) => <Image {...props} src={CRMIcon} alt="CRM Icon" />,
  Apps: (props: IconProps) => (
    <Image {...props} src={AppsIcon} alt="Apps Icon" />
  ),
  Bell: (props: IconProps) => (
    <Image {...props} src={Notification} alt="Bell Icon" />
  ),
  Message: (props: IconProps) => (
    <Image {...props} src={ChatIcon} alt="Message Icon" />
  ),
  Menu: (props: IconProps) => (
    <Image {...props} src={MenuIcon} alt="Menu Icon" />
  ),
  ChevronDown: (props: IconProps) => <ChevronDown {...props} />,
  Download: (props: IconProps) => <Download {...props} />,
  Info: (props: IconProps) => <Info {...props} />,
  CheckCircle: (props: IconProps) => <CheckCircle {...props} />,
  BookOpen: (props: IconProps) => <BookOpen {...props} />,
  Coffee: (props: IconProps) => <Coffee {...props} />,
  GraduationCap: (props: IconProps) => <GraduationCap {...props} />,
  CreditCard: (props: IconProps) => <CreditCard {...props} />,
  ShoppingBag: (props: IconProps) => <ShoppingBag {...props} />,
  Camera: (props: IconProps) => <Camera {...props} />,
  FileText: (props: IconProps) => <FileText {...props} />,
  Calendar: (props: IconProps) => <Calendar {...props} />,
  X: (props: IconProps) => <X {...props} />,
  Folder: (props: IconProps) => <Folder {...props} />,
  Layers: (props: IconProps) => <Layers {...props} />,
  Settings: (props: IconProps) => <Settings {...props} />,
  History: (props: IconProps) => <History {...props} />,
  Gift: (props: IconProps) => <Gift {...props} />,
  Zap: (props: IconProps) => <Zap {...props} />,
  Bug: (props: IconProps) => <Bug {...props} />,
  ArrowRightLeft: (props: IconProps) => <ArrowRightLeft {...props} />,
  LogOut: (props: IconProps) => <LogOut {...props} />,
  LinkInMyBio: (props: IconProps) => (
    <Image {...props} src={LinkInMyBio} alt="Link in My Bio Icon" />
  ),
  MediaKit: (props: IconProps) => (
    <Image {...props} src={MediaKitIcon} alt="Media Kit Icon" />
  ),
  Receipt: (props: IconProps) => (
    <Image {...props} src={ReceiptIcon} alt="Receipt Icon" />
  ),
  Invoice: (props: IconProps) => (
    <Image {...props} src={InvoiceIcon} alt="Invoice Icon" />
  ),
  Store: (props: IconProps) => (
    <Image {...props} src={StoreIcon} alt="Store Icon" />
  ),
  ArrowUp: (props: IconProps) => (
    <Image {...props} src={UpIcon} alt="Arrow Up Icon" />
  ),
  ArrowDown: (props: IconProps) => (
    <Image {...props} src={DownIcon} alt="Arrow Down Icon" />
  ),
  Close: (props: IconProps) => (
    <Image {...props} src={CloseIcon} alt="Close Icon" />
  ),
};

export default Icons;
