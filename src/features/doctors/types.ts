export type Doctor = {
  id: string;
  userId: string;
  title: string;
  bio: string;
  yearsOfExperience: number;
  consultationFeeInPerson: string;
  consultationFeeOnline: string;
  averageRating: string;
  totalReviews: number;
  isVerified: boolean;
  isAvailableForOnline: boolean;
  isAvailableForInPerson: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    image: string;
  };
  doctorDepartments?: any[];
  doctorSpecializations?: any[];
  chambers?: any[];
};

export type DoctorFilters = {
  searchTerm?: string;
  departmentId?: string;
  specializationId?: string;
  consultationType?: "ONLINE" | "IN_PERSON";
  minFee?: string;
  maxFee?: string;
  verifiedOnly?: string;
  sortBy?: "createdAt" | "experience" | "rating" | "fee";
  sortOrder?: "asc" | "desc";
  page?: string;
  limit?: string;
};

export type PaginatedDoctors = {
  data: Doctor[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CreateDoctorInput = {
  name: string;
  email: string;
  password?: string;
  title: string;
  bio: string;
  licenseNumber: string;
  yearsOfExperience: number;
  consultationFeeInPerson: number;
  consultationFeeOnline: number;
  isAvailableForOnline: boolean;
  isAvailableForInPerson: boolean;
  departmentIds: string[];
  specializationIds: string[];
};

export type Department = {
  id: string;
  name: string;
  description?: string;
};

export type Specialization = {
  id: string;
  name: string;
  description?: string;
};
