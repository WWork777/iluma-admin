export interface Order {
  id: string;
  phone: string;
  name: string;
  amount: number;
  composition: string;
  status: 'completed' | 'pending';
}

export interface DailyHistory {
  date: string;
  orders: Order[];
}

export const orderHistoryData: DailyHistory[] = [
  {
    date: "Сегодня",
    orders: [
      { id: "ORD-001", phone: "+7 (999) 123-45-67", name: "Иван Иванов", amount: 1500, composition: "Худи черное (M) Худи черное (M) Худи черное (M) Худи черное (M) Худи черное (M)", status: "pending" },
      { id: "ORD-002", phone: "+7 (900) 765-43-21", name: "Анна Смирнова", amount: 3200, composition: "Футболка белая (S), Кепка", status: "completed" },
    ]
  },
  {
    date: "Вчера",
    orders: [
      { id: "ORD-003", phone: "+7 (800) 555-35-35", name: "Петр Петров", amount: 850, composition: "Шоппер лого", status: "completed" },
      { id: "ORD-004", phone: "+7 (911) 222-33-44", name: "Елена Соколова", amount: 5000, composition: "Спортивный костюм (L), Носки", status: "completed" },
      { id: "ORD-005", phone: "+7 (922) 333-44-55", name: "Алексей Максимов", amount: 2100, composition: "Свитшот серый (XL)", status: "completed" }
    ]
  },
  {
    date: "23 октября 2023 г.",
    orders: [
      { id: "ORD-006", phone: "+7 (933) 111-22-33", name: "Дмитрий Волков", amount: 12000, composition: "Куртка зимняя (M), Шапка", status: "completed" },
      { id: "ORD-007", phone: "+7 (944) 444-55-66", name: "Мария Зайцева", amount: 450, composition: "Значок 3шт", status: "completed" }
    ]
  }
];