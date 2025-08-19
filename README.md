```
Made by: Antonio Gagliarducci
Student n. 0159554–86
Class ACS-302
Academic year 2024–2025
```

# Warehouse Management Dashboard (PROG-6)

A real-time React dashboard for managing warehouse operations, including truck appointments, purchase orders, and inventory levels. Built with TypeScript, React, MUI, and TanStack Query.

## Screenshots:

![Dashboard](screenshots/1.png)
![Dashboard side panel with info](screenshots/2.png)
![form create appointment empty](screenshots/3.png)
![form create appointment with informations](screenshots/4.png)
![form create appointment submitted](screenshots/5.png)
![All warehouses page](screenshots/6.png)
![All warehouses page with side panel](screenshots/7.png)
![All purchase orders](screenshots/8.png)
![All warehouses page with side panel](screenshots/9.png)
![Details of an appointment](screenshots/10.png)

## Features

- **Real-Time Data**: Live updates for appointments, trucks on site, warehouses, and purchase orders (polling every 10 seconds).
- **Create Appointments**: Schedule new truck arrivals with form validation.
- **Interactive Dashboard**: Click on stat cards or table rows to view detailed information in side panels.
- **Responsive Design**: Works on desktop and mobile devices.
- **Data Visualization**:
    - **Appointments Table**: View all appointments with status badges (On Time, Early, Late, Pending) and time deviation.
    - **Warehouses Table**: Monitor capacity usage with progress bars and activity logs.
    - **Purchase Orders Table**: Track order fulfillment status.

## Technologies Used

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Material-UI (MUI) v7
- **State & Data**: TanStack Query (React Query) for data fetching and caching
- **HTTP Client**: Axios
- **Routing**: React Router v7
- **Form Handling**: Native state management with React Hooks
- **Build Tool**: Vite
- **Linting**: ESLint with TypeScript and React Hooks plugins

## Project Structure

```
frontend-prog6/
├── public/                  # Static assets
├── src/
│   ├── api/                 # API service functions
│   ├── components/
│   │   ├── forms/           # Form components
│   │   ├── layouts/         # Layout wrappers
│   │   ├── shared/          # Reusable UI components
│   │   └── ui/              # Data display components (tables, cards)
│   ├── hooks/               # Custom React hooks (useQuery, useMutation)
│   ├── pages/               # Page components
│   ├── types/               # TypeScript interfaces and types
│   ├── utils/               # Utility functions (e.g., time formatting)
│   └── config/              # Configuration files (e.g., API base URL)
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```


## Environment Variables

Create a `.env` file in the root directory to configure the API base URL:

```env
VITE_API_URL=http://localhost:8090/api
```

## Scripts

- `npm install`: Install dependencies
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run lint`: Run ESLint checks

## API Integration 

The application communicates with a backend API using the base URL defined in src/config/api.ts. The following endpoints are used:

- `GET` `/appointments/status` - Fetch all appointment statuses
- `POST` `/appointments/create` - Create a new appointment
- `GET` `/trucks/on-site` - Get the number of trucks currently on site
- `GET` `/warehouses` - Fetch all warehouse data
- `GET` `/purchase-orders/status` - Fetch all purchase order statuses
     
## Key Components 

- `DataTable`: Displays appointment data with a side panel for detailed view.
- `WarehouseDataTable`: Shows warehouse capacity with color-coded progress bars.
- `PurchaseOrderDataTable`: Tracks purchase order fulfillment.
- `StatCard`: Clickable dashboard cards for quick navigation.
- `SidePanel`: Reusable component for displaying detailed information.
- `useAppointments`, `useTrucksOnSite`..: Custom hooks for data fetching

## How to use

- **Dashboard**: View real-time stats and appointment list.
- **Create Appointment**: Click "Create New Appointment" to schedule a truck arrival.
- **All Warehouses**: Navigate to see warehouse capacity and activity logs.
- **Purchase Orders**: View and track order fulfillment status.
- **Appointment Details**: Click on an appointment row or use the URL /appointment/:id to see details.
     

# License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.