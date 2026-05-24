/* =====================================================================
   БАЗА МАТЕРИАЛОВ САЙТА  —  это единственный файл, который нужно
   менять, чтобы добавить, убрать или поправить материалы.

   КАК ДОБАВИТЬ МАТЕРИАЛ (самый простой способ):
   откройте в браузере файл «redaktor.html» — там форма с кнопками,
   ничего писать руками не нужно.

   КАК ДОБАВИТЬ МАТЕРИАЛ ВРУЧНУЮ:
   1) найдите нужный раздел (например, "Химия — задания");
   2) внутри groups найдите нужную группу (например, "Часть 1");
   3) скопируйте одну строку с { t: "...", url: "..." } и вставьте рядом;
   4) поменяйте t (название) и url (ссылку на файл);
   5) сохраните файл и заново загрузите его на хостинг.

   t   — название материала (то, что видит ученик)
   url — ссылка на файл (.docx, .pdf, видео и т.д.)
         можно вставить ссылку на файл в Яндекс.Диске / Google Диске
         или путь к файлу внутри сайта, например "assets/zadanie-1.docx"
   note (необязательно) — серая подпись под названием
   ===================================================================== */

window.MATERIALY = {

  sections: [

    /* ============== ХИМИЯ — ЗАДАНИЯ ============== */
    {
      id: "him-zadaniya",
      title: "Химия — задания",
      subtitle: "Номера соответствуют спецификатору ЕГЭ",
      icon: "⚗",
      accent: "gold",
      groups: [
        {
          name: "Часть 1",
          items: [
            { t: "1. Строение электронных оболочек атомов. Электронная конфигурация атома.", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-1.docx" },
            { t: "2. Закономерности изменения свойств элементов по периодам и группам.", url: "http://dmsolovkov.ru/wp-content/uploads/2022/10/задание-2.docx" },
            { t: "3. Электроотрицательность. Степень окисления и валентность.", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-3.docx" },
            { t: "Задания №1–3 нового образца", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/Задание-1-3-новые.docx" },
            { t: "4. Химическая связь. Тип кристаллической решётки.", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/задание-4-нов-1.docx" },
            { t: "4а. Задание старого образца", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/задание-4-стар.docx" },
            { t: "4б. Задание нового образца", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/задание-4-нов.docx" },
            { t: "5. Классификация и номенклатура неорганических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-5.docx" },
            { t: "6. Химические свойства неорганических веществ (общее)", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/Задание-6-общее.docx" },
            { t: "6а. Общая характеристика металлов", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Общая-характ.металлов.doc" },
            { t: "6б. Металлы главных подгрупп", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Металлы-IA-IIA-и-Al.doc" },
            { t: "6в. Металлы побочных подгрупп (медь, цинк, железо, хром)", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Медь-цинк-железо-хром.doc" },
            { t: "6г. Общая характеристика неметаллов", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Общая-характ.неметаллов.doc" },
            { t: "6д. Углерод и кремний", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Углерод-и-кремний.doc" },
            { t: "6е. Азот и фосфор", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Азот-фосфор.doc" },
            { t: "6ж. Сера и кислород", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Сера-кислород.doc" },
            { t: "6з. Галогены", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6.-Галогены.docx" },
            { t: "6и. Оксиды", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-6-оксиды.docx" },
            { t: "6к. Основания", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-7.-Основания.doc" },
            { t: "6л. Кислоты", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-7.-Кислоты.doc" },
            { t: "6м. Соли", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-7.-Соли.doc" },
            { t: "6н. Электролиты", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-7.-Электролиты.doc" },
            { t: "6о. Ионные реакции", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-7.-Ионные-реакции.doc" },
            { t: "7. Химические свойства неорганических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-8.docx" },
            { t: "8. Химические свойства неорганических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-9.docx" },
            { t: "9. Взаимосвязь неорганических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-9.docx" },
            { t: "10. Классификация и номенклатура органических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-10.docx" },
            { t: "11. Теория строения органических соединений. Изомерия и гомология.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-11.docx" },
            { t: "12а. Химические свойства углеводородов.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-12а-УВ.docx" },
            { t: "12б. Свойства кислородсодержащих органических соединений.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-12б-О-сод.docx" },
            { t: "13. Азотсодержащие соединения. Биологически важные вещества.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-13.docx" },
            { t: "14. Химические свойства углеводородов.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-14-УВ.docx" },
            { t: "15. Свойства кислородсодержащих органических соединений.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-15-О-содерж.docx" },
            { t: "16. Взаимосвязь органических соединений.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-16.docx" },
            { t: "17. Классификация химических реакций.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-17-Типы-реакций-1.docx" },
            { t: "18. Скорость реакции и её зависимость от факторов.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-18-Скорость-1.docx" },
            { t: "19. Окислительно-восстановительные реакции.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/12/задание-19-ОВР.docx" },
            { t: "20. Электролиз расплавов и растворов.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/12/задание-20-Электролиз.docx" },
            { t: "21а. Гидролиз солей. Среда растворов (с 2022 г).", url: "http://dmsolovkov.ru/wp-content/uploads/2022/08/Задание-21-2022-хим.docx" },
            { t: "21б. Гидролиз солей (старого образца).", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-23.-Гидролиз.docx" },
            { t: "22. Химическое равновесие. Смещение равновесия.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/Задание-22-Равновесие.docx" },
            { t: "22а. Задание старого образца", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/Задание-22-старый-тип.docx" },
            { t: "22б. Задание нового образца", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/Задание-22-новый-тип.docx" },
            { t: "23. Химическое равновесие. Расчёты по уравнениям.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-23-2022.docx" },
            { t: "24а. Качественные реакции на неорганические вещества и ионы.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-24-неорг.docx" },
            { t: "24б. Качественные реакции органических соединений.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/задание-24-орг.docx" },
            { t: "25. Лаборатория, производства, полимеры, экология.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/10/Задание-25-Производства.docx" },
            { t: "26. Растворимость и массовая доля вещества в растворе.", url: "http://dmsolovkov.ru/wp-content/uploads/2023/12/задание-26-Растворы.docx" },
            { t: "27. Расчёты теплового эффекта (термохимия).", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/задание-28-термохимия.docx" },
            { t: "28а. Простейшие расчёты по уравнениям реакций", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-29-прост-расч.docx" },
            { t: "28б. Массовая доля", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-29-масс-доля.docx" },
            { t: "28в. Примеси и выход", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-29-примеси-и-выход.docx" },
            { t: "28г. Избыток-недостаток", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-29-изб-нед.docx" },
            { t: "28д. Смешанные задачи", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-29-смешанные.docx" }
          ]
        },
        {
          name: "Часть 2",
          items: [
            { t: "29. Окислительно-восстановительные реакции.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-29.docx" },
            { t: "30. Электролитическая диссоциация. Реакции ионного обмена.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-30.docx" },
            { t: "31. Взаимосвязь классов неорганических веществ.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-31.docx" },
            { t: "32. Взаимосвязь органических соединений.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-32.docx" },
            { t: "33. Установление молекулярной и структурной формулы.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-33-2022.docx" },
            { t: "Задачи 34. Реакции в растворах", url: "http://dmsolovkov.ru/wp-content/uploads/2021/09/С4-растворы-2020.docx" },
            { t: "Задачи 34. Растворимость", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/Задание-34-растворимость-2022.docx" },
            { t: "Задачи 34. Тип соли", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-34-тип-соли-2017.docx" },
            { t: "Задачи 34. Смеси", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-34-Смеси.docx" },
            { t: "Задачи 34. Кристаллогидраты", url: "http://dmsolovkov.ru/wp-content/uploads/2021/09/С4-Кристаллогидраты-2020.docx" },
            { t: "Задачи 34. Электролиз", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задачи-34-Электролиз-2022.docx" },
            { t: "Задачи 34. Пластинки", url: "http://dmsolovkov.ru/wp-content/uploads/2021/08/Задание-34-Пластинки.docx" },
            { t: "Задачи 34. Атомистика", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-34-Атомистика-2022.docx" },
            { t: "Задачи 34. Комбинированные задачи", url: "http://dmsolovkov.ru/wp-content/uploads/2025/08/Задание-34-Комбинированные.docx" }
          ]
        }
      ]
    },

    /* ============== БИОЛОГИЯ — ЗАДАНИЯ ============== */
    {
      id: "bio-zadaniya",
      title: "Биология — задания",
      subtitle: "Номера соответствуют спецификатору ЕГЭ",
      icon: "✎",
      accent: "emerald",
      groups: [
        {
          name: "Часть 1",
          items: [
            { t: "1. Современная биология. Биологические науки.", note: "Работа с таблицей", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-1.docx" },
            { t: "2. Методы биологической науки.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-2.docx" },
            { t: "3. Генетическая информация в клетке. Хромосомный набор.", note: "Расчётные задачи", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-3.docx" },
            { t: "4. Моно- и дигибридное, анализирующее скрещивание.", note: "Решение задачи", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-4.docx" },
            { t: "5. Клетка и организм как биологические системы.", note: "Задание с рисунком", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-5.docx" },
            { t: "6а. Организм как биологическая система.", note: "Соответствие (с рисунком)", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-6а.docx" },
            { t: "6б. Организм, селекция, биотехнология.", note: "Соответствие (с рисунком)", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-6б.docx" },
            { t: "7а. Клетка как биологическая система.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-7а.docx" },
            { t: "7б. Организм, селекция, биотехнология.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-7б.docx" },
            { t: "8. Клетка, организм, селекция, биотехнология.", note: "Последовательность", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-8.docx" },
            { t: "9. Многообразие организмов. Грибы, растения, животные.", note: "Задание с рисунком", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-9.docx" },
            { t: "10. Многообразие организмов.", note: "Соответствие", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-10.docx" },
            { t: "11. Многообразие организмов.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-11.docx" },
            { t: "12. Систематические категории и их соподчинённость.", note: "Последовательность", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-12.docx" },
            { t: "13. Организм человека.", note: "Задание с рисунком", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-13.docx" },
            { t: "14. Организм человека.", note: "Соответствие", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-14.docx" },
            { t: "15. Организм человека. Гигиена.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-15.docx" },
            { t: "16. Организм человека.", note: "Последовательность", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-16.docx" },
            { t: "17. Эволюция живой природы.", note: "Работа с текстом", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-17.docx" },
            { t: "18. Экосистемы. Биосфера.", note: "Множественный выбор", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-18.docx" },
            { t: "19а. Экосистемы. Биосфера.", note: "Соответствие", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-19а-экология.docx" },
            { t: "19б. Эволюция. Происхождение человека.", note: "Соответствие", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-19б-эвол.docx" },
            { t: "20. Общебиологические закономерности. Здоровье.", note: "Работа с таблицей", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-20.docx" },
            { t: "21. Анализ данных в табличной или графической форме.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-21.docx" }
          ]
        },
        {
          name: "Часть 2",
          items: [
            { t: "22. Применение знаний в практических ситуациях (старый тип).", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-22-старое.docx" },
            { t: "22-23. Анализ экспериментальных данных, выводы и прогнозы.", url: "http://dmsolovkov.ru/wp-content/uploads/2024/10/Задание-22-23.docx" },
            { t: "24а. Ботаника (задание с изображением)", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-24-Ботаника.docx" },
            { t: "24б. Зоология", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-24-Зоология.docx" },
            { t: "24в. Анатомия человека", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-24-Анатомия.docx" },
            { t: "24г. Общая биология", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-24-Общая-биология.docx" },
            { t: "24д. Геологические эры и периоды", url: "http://dmsolovkov.ru/wp-content/uploads/2023/09/Задание-24-Эры-и-периоды.docx" },
            { t: "25. Знания о человеке и многообразии организмов.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-25.docx" },
            { t: "26. Общая биология в новой ситуации.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/09/Задание-26.docx" },
            { t: "27. Задачи по цитологии и эволюции.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/10/Задание-27.docx" },
            { t: "28. Задачи по генетике.", url: "http://dmsolovkov.ru/wp-content/uploads/2025/10/Задание-28.docx" }
          ]
        }
      ]
    },

    /* ============== БИОЛОГИЯ — ТЕОРИЯ ============== */
    {
      id: "bio-teoriya",
      title: "Биология — теория",
      subtitle: "Теоретические материалы по разделам",
      icon: "📖",
      accent: "emerald",
      groups: [
        {
          name: "Ботаника",
          items: [
            { t: "Введение", url: "http://dmsolovkov.ru/11-2/" },
            { t: "Строение клетки растения", url: "http://dmsolovkov.ru/12-2/" },
            { t: "Ткани растений", url: "http://dmsolovkov.ru/13-2/" },
            { t: "Корень", url: "http://dmsolovkov.ru/14-2/" },
            { t: "Побег", url: "http://dmsolovkov.ru/15-2/" },
            { t: "Почка", url: "http://dmsolovkov.ru/16-2/" },
            { t: "Лист", url: "http://dmsolovkov.ru/17-2/" },
            { t: "Стебель", url: "http://dmsolovkov.ru/18-2/" },
            { t: "Вегетативное размножение", url: "http://dmsolovkov.ru/19-2/" },
            { t: "Семя", url: "http://dmsolovkov.ru/110-2/" },
            { t: "Цветок", url: "http://dmsolovkov.ru/111-2/" },
            { t: "Соцветия", url: "http://dmsolovkov.ru/112-2/" },
            { t: "Плоды", url: "http://dmsolovkov.ru/113-2/" },
            { t: "Систематика растений", url: "http://dmsolovkov.ru/115-2/" },
            { t: "Водоросли", url: "http://dmsolovkov.ru/116-2/" },
            { t: "Отдел Мохообразные", url: "http://dmsolovkov.ru/117-2/" },
            { t: "Папоротникообразные", url: "http://dmsolovkov.ru/118-2/" },
            { t: "Отдел Голосеменные", url: "http://dmsolovkov.ru/119-2/" },
            { t: "Отдел Покрытосеменные (Цветковые)", url: "http://dmsolovkov.ru/120-2/" },
            { t: "Бактерии", url: "http://dmsolovkov.ru/122-2/" },
            { t: "Царство Грибы", url: "http://dmsolovkov.ru/123-2/" },
            { t: "Лишайники", url: "http://dmsolovkov.ru/124-2/" },
            { t: "Тесты по ботанике (с ответами)", note: "анатомия, систематика, итоговый", url: "http://dmsolovkov.ru/114-2/" }
          ]
        },
        { name: "Зоология", items: [] },
        { name: "Анатомия", items: [] },
        { name: "Общая биология", items: [] }
      ]
    },

    /* ============== МЕДИАТЕКА ============== */
    {
      id: "mediateka",
      title: "Медиатека",
      subtitle: "Презентации и наглядные материалы",
      icon: "🗂",
      accent: "emerald",
      groups: [
        { name: "Ботаника", items: [] },
        { name: "Зоология", items: [] },
        { name: "Анатомия", items: [] },
        { name: "Общая биология", items: [] }
      ]
    },

    /* ============== ВИДЕОЛЕКЦИИ ============== */
    {
      id: "video",
      title: "Видеолекции",
      subtitle: "Записи разборов и лекций",
      icon: "▶",
      accent: "gold",
      groups: [
        { name: "Ботаника", items: [] },
        { name: "Зоология", items: [] },
        { name: "Анатомия", items: [] },
        { name: "Общая биология", items: [] }
      ]
    }

  ]
};
