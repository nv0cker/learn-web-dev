from datetime import time


class Master:
    def __init__(self, master_id, name):
        self.master_id = master_id
        self.name = name


class Service:
    def __init__(self, service_id, title):
        self.service_id = service_id
        self.title = title


class Appointment:
    def __init__(self, appointment_id, client_name, master_id, service_id, time):
        self.id = appointment_id
        self.client_name = client_name
        self.master_id = master_id
        self.service_id = service_id
        self.time = time


masters = [Master(1, "Анна"), Master(2, "Мария")]
services = [Service(1, "Стрижка"), Service(2, "Маникюр")]
appointments = []


def get_master(master_id):
    return next((master for master in masters if master.master_id == master_id), None)


def get_service(service_id):
    return next((service for service in services if service.service_id == service_id), None)


def create_appointment(client_name: str, master_id: int, service_id: int, time_value: str) -> Appointment | None:
    if not client_name or not client_name.strip() or not master_id or not service_id or not time_value:
        return None

    master = get_master(master_id)
    service = get_service(service_id)
    if master is None or service is None:
        return None

    try:
        hour, minute = map(int, time_value.split(":"))
        start = time(hour, minute)
    except ValueError:
        return None

    if not time(8) <= start <= time(20):
        return None

    formatted_time = start.strftime("%H:%M")
    for existing in appointments:
        if existing.master_id == master_id and existing.time == formatted_time:
            return None

    appointment = Appointment(len(appointments) + 1, client_name.strip(), master.master_id,
                              service.service_id, formatted_time)
    appointments.append(appointment)
    return appointment


if __name__ == "__main__":
    create_appointment("Иванова А.А.", 1, 1, "10:00")
    create_appointment("Петрова А.А.", 1, 1, "11:00")
    print("Список записей:")
    for appointment in appointments:
        print(appointment.client_name, appointment.time)

    appointments.clear()
    create_appointment("", 1, 1, "12:00")
    print(len(appointments))
    create_appointment("Сидорова А.А.", 1, 1, "00:00")
    print(len(appointments))
