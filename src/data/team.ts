
export interface TeamMember {
    id: string;
    name: string;
    role: string;
    category: 'faculty' | 'student';
    department: string;
    year?: string;
    image: string;
    linkedin?: string;
}

export const facultyCoordinators: TeamMember[] = [
    {
        id: 'F01',
        name: 'Dr. K. Usha Bala',
        role: 'Head of the Department',
        category: 'faculty',
        department: 'CSE — Cyber Security and IOT',
        image: '/images/ushamam.jpg'
    },
    {
        id: 'F02',
        name: 'Mr. R. Raakesh Kumar',
        role: 'Faculty Coordinator',
        category: 'faculty',
        department: 'CSE — Cyber Security',
        image: '/images/raakeshsir.jpeg'
    }
];

export const studentCoordinators: TeamMember[] = [
    {
        id: 'S01',
        name: 'S.V. Sai Deepansh',
        role: 'President',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/deepansh.jpeg'
    },
    {
        id: 'S02',
        name: 'M. Bharadwaj',
        role: 'Vice President',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/bharadwaj.png'
    },
    {
        id: 'S03',
        name: 'Neelesh Sahu',
        role: 'Secretary',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/neelesh.jpeg'
    },
    {
        id: 'S04',
        name: 'Ch. Pranitha',
        role: 'Operations Head',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/pranitha.jpeg'
    },
    {
        id: 'S05',
        name: 'Y. Lahari',
        role: 'Joint Secretary',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/lahari.jpeg'
    },
    {
        id: 'S06',
        name: 'Veera Prakash',
        role: 'Treasurer',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/veera.jpeg'
    },
    {
        id: 'S07',
        name: 'K. Karun',
        role: 'Media',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/karun.jpeg'
    },
    {
        id: 'S08',
        name: 'Gautham',
        role: 'Media',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/gautham.jpeg'
    },
    {
        id: 'S09',
        name: 'T. Shyam Sai',
        role: 'Operations',
        category: 'student',
        department: 'CSE-Cyber Security',
        year: '3rd year',
        image: '/images/shyam.jpeg'
    }
];
