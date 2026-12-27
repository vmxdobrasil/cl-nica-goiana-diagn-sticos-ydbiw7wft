migrate(
  (app) => {
    // 1. services collection
    const servicesCollection = new Collection({
      name: 'services',
      type: 'base',
      listRule: '', // Public read
      viewRule: '', // Public read
      createRule: null, // superusers / migrations only
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
        {
          name: 'type',
          type: 'select',
          required: true,
          values: ['consulta', 'exame'],
          maxSelect: 1,
        },
        { name: 'duration', type: 'text', required: true },
        { name: 'preparation', type: 'text' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_services_type ON services (type)',
        'CREATE INDEX idx_services_name ON services (name)',
      ],
    })
    app.save(servicesCollection)

    // 2. appointments collection
    const appointmentsCollection = new Collection({
      name: 'appointments',
      type: 'base',
      listRule: "@request.auth.id != '' && patient = @request.auth.id",
      viewRule: "@request.auth.id != '' && patient = @request.auth.id",
      createRule: "@request.auth.id != '' && @request.body.patient = @request.auth.id",
      updateRule: "@request.auth.id != '' && patient = @request.auth.id",
      deleteRule: "@request.auth.id != '' && patient = @request.auth.id",
      fields: [
        {
          name: 'patient',
          type: 'relation',
          required: true,
          collectionId: '_pb_users_auth_',
          cascadeDelete: true,
          maxSelect: 1,
        },
        {
          name: 'service',
          type: 'relation',
          required: true,
          collectionId: servicesCollection.id,
          cascadeDelete: false,
          maxSelect: 1,
        },
        { name: 'date', type: 'text', required: true },
        { name: 'time', type: 'text', required: true },
        {
          name: 'status',
          type: 'select',
          required: true,
          values: ['solicitado', 'cancelado'],
          maxSelect: 1,
        },
        { name: 'notes', type: 'text' },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_appointments_patient ON appointments (patient)',
        'CREATE INDEX idx_appointments_date ON appointments (date)',
        'CREATE INDEX idx_appointments_status ON appointments (status)',
      ],
    })
    app.save(appointmentsCollection)
  },
  (app) => {
    try {
      const appointmentsCollection = app.findCollectionByNameOrId('appointments')
      app.delete(appointmentsCollection)
    } catch (_) {}
    try {
      const servicesCollection = app.findCollectionByNameOrId('services')
      app.delete(servicesCollection)
    } catch (_) {}
  },
)
