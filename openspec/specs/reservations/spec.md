# reservations Specification

## Purpose

Give a receptionist a persistent room schedule for reviewing reservations and recording a stay.

## Requirements

### Requirement: Record and review a stay

The desk SHALL display five rooms with sample reservations on first use. It SHALL retain valid stays in this browser and show each booked night from check-in through the night before check-out. Guest names must contain visible text.

#### Scenario: OPEN-1-AC01 See five rooms

- **GIVEN** five rooms with sample stays
- **WHEN** a receptionist opens the weekly calendar
- **THEN** each room shows its booked nights

#### Scenario: OPEN-1-AC02 Record a stay

- **GIVEN** a guest name, room and valid stay dates
- **WHEN** the receptionist saves the reservation
- **THEN** the new stay appears in the reservation list

#### Scenario: OPEN-1-AC03 Show booked nights

- **GIVEN** a newly saved stay
- **WHEN** the receptionist views its week
- **THEN** the calendar shows the stay through the night before check-out

#### Scenario: OPEN-1-AC04 Keep bookings after reload

- **GIVEN** a saved reservation
- **WHEN** the receptionist reloads the same browser
- **THEN** the reservation is still listed

#### Scenario: OPEN-1-AC05 Correct invalid dates

- **GIVEN** a check-out date on or before check-in
- **WHEN** the receptionist tries to save
- **THEN** the form requests a later check-out date
