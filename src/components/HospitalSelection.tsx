import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Search,
  ArrowRight,
  CheckCircle2,
  Stethoscope
} from 'lucide-react';
import type { Hospital, User } from '@/types';

interface HospitalSelectionProps {
  user: User;
  hospitals: Hospital[];
  onSelectHospital: (hospital: Hospital) => void;
}

export function HospitalSelection({ user, hospitals, onSelectHospital }: HospitalSelectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleContinue = () => {
    if (selectedHospital) {
      onSelectHospital(selectedHospital);
    }
  };

  return (
    <div className="min-h-screen gradient-login flex flex-col items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-teal-400/10 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <div className="mx-auto w-16 h-16 gradient-primary rounded-xl flex items-center justify-center shadow-lg mb-4">
          <Stethoscope className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white">Select Hospital</h1>
        <p className="text-white/70 mt-2">
          Welcome back, {user.name}. Please select a hospital to continue.
        </p>
      </div>

      {/* Search */}
      <div className="relative z-10 w-full max-w-2xl mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search hospitals by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-12 bg-white/95 backdrop-blur-sm border-0 shadow-lg text-slate-800 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Hospital Cards */}
      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto p-1">
        {filteredHospitals.map((hospital) => {
          const isSelected = selectedHospital?.id === hospital.id;
          return (
            <Card
              key={hospital.id}
              onClick={() => setSelectedHospital(hospital)}
              className={`
                cursor-pointer transition-all duration-300 border-2
                ${isSelected 
                  ? 'border-teal-500 bg-teal-50 shadow-lg shadow-teal-500/20' 
                  : 'border-transparent bg-white/95 hover:bg-white hover:shadow-lg'
                }
              `}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  {/* Hospital Icon/Color */}
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${hospital.color}20` }}
                  >
                    <Building2 
                      className="w-7 h-7" 
                      style={{ color: hospital.color }}
                    />
                  </div>

                  {/* Hospital Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-slate-800 truncate">{hospital.name}</h3>
                      {isSelected && (
                        <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                      )}
                    </div>
                    
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{hospital.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Phone className="w-4 h-4 flex-shrink-0" />
                        <span>{hospital.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Mail className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{hospital.email}</span>
                      </div>
                    </div>

                    {/* Departments */}
                    <div className="mt-3 flex flex-wrap gap-1">
                      {hospital.departments.slice(0, 3).map((dept) => (
                        <Badge 
                          key={dept} 
                          variant="secondary"
                          className="text-xs bg-slate-100 text-slate-600"
                        >
                          {dept}
                        </Badge>
                      ))}
                      {hospital.departments.length > 3 && (
                        <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                          +{hospital.departments.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Continue Button */}
      <div className="relative z-10 mt-8">
        <Button
          onClick={handleContinue}
          disabled={!selectedHospital}
          className="px-8 h-12 gradient-primary hover:opacity-90 text-white font-semibold text-base transition-all shadow-lg shadow-teal-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-center">
        <p className="text-white/60 text-sm">
          © 2026 Urology Clinic Management System. All rights reserved.
        </p>
      </div>
    </div>
  );
}
