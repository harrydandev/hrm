import {
  ArrowRightLeft,
  Banknote,
  CheckSquare,
  ClipboardList,
  Clock,
  FileText,
  Folder,
  HelpCircle,
  LogOut,
  Sparkles,
  Star,
  Target,
  UserCircle,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react"

export const sidebarData = {
  navGroups: [
    {
      title: "NHÂN SỰ",
      items: [
        { label: "Nhân Sự", icon: Users },
        { label: "Tuyển Dụng", icon: UserPlus },
        { label: "Biến Động NS", icon: ArrowRightLeft },
        { label: "Offboarding", icon: LogOut },
      ],
    },
    {
      title: "HIỆU SUẤT",
      items: [
        { label: "KPI", icon: Target },
        { label: "Chấm Công", icon: Clock },
        { label: "Đánh Giá", icon: Star },
      ],
    },
    {
      title: "TÀI CHÍNH",
      items: [
        { label: "Lương", icon: Wallet },
        { label: "Tạm Ứng", icon: Banknote },
      ],
    },
    {
      title: "BÁO CÁO",
      items: [
        { label: "Quản Lý Đơn", icon: FileText },
        { label: "Báo Cáo TH", icon: ClipboardList },
        { label: "Hồ Sơ Mẫu", icon: Folder },
      ],
    },
    {
      title: "CÔNG CỤ",
      items: [
        { label: "Phê Duyệt", icon: CheckSquare },
        { label: "HR Copilot", icon: Sparkles },
      ],
    },
  ],
  footer: [
    { label: "Hồ Sơ", icon: UserCircle },
    { label: "Hướng Dẫn", icon: HelpCircle, isAccent: true },
  ],
}
