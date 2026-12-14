# События локальной демонстрации

В DevTools → Application → Session Storage откройте `skillflow.analytics.session.v1`. В записи есть `version` (1), `source` (local_interaction), `at` (Unix ms), `name`, `properties`. Вкладка хранит последние 500 событий, переживает перезагрузку и обычно очищается при закрытии. Журнал работает без сети. Ошибка записи журнала не влияет на сценарий. Сброс учебного плана оставляет журнал для проверки.

| Событие | Когда | Свойства |
|---|---|---|
| landing_opened | Монтирование лендинга | — |
| cta_clicked | Основная ссылка на продукт, витрину или тарифная ссылка на форму | destination: app/system/form; variant: A/B |
| roi_changed | Изменение ползунка | parameter: hires/salary/weeks |
| role_switched | Фактическая смена роли | role: manager/employee |
| course_assigned | Новое назначение принято | course: идентификатор курса каталога |
| course_opened | Игрок курса стал доступен | course |
| learning_started | Первый выбранный ответ в данном открытии урока | course |
| quiz_completed | Результат квиза принят | course, credited: true для нового зачёта |
| course_completed | Зачтённый квиз впервые довёл курс до 100% | course |
| scenario_error | Ошибка формы, назначения, дубликат или отказ учебного хранилища | reason: invalid_form/invalid_assignment/duplicate/storage_write |
| demo_form_completed | Форма прошла локальную валидацию | — |

В журнал не включаются имя, контакты, профиль сотрудника, ответы, баллы, сроки, комментарии и значения ползунков. Синтетические ряды в mockData, ROI и питче не попадают в журнал. Времена описывают действия внутри демо, методология знаменателей приведена в [Analytics Plan](../research/Analytics-Plan.md).
