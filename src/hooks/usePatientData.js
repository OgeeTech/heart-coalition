import { useState, useEffect } from 'react';

const usePatientData = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const username = 'coalition';
                const password = 'skills-test';
                const auth = btoa(`${username}:${password}`);

                const response = await fetch(
                    "https://fedskillstest.coalitiontechnologies.workers.dev",
                    {
                        headers: {
                            Authorization: `Basic ${auth}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }

                const data = await response.json();
                setPatients(data);
            } catch (err) {
                setError('Could not load patient data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);

    return { patients, loading, error };
};

export default usePatientData;
