'use client';

import { Server, Globe, HardDrive, Cpu, Shield, Lock, CheckCircle, MapPin, Terminal, Box, Layers, Crown, Database } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const osList = [
  { id: 'ubuntu-24', label: 'Ubuntu 24.04 LTS', version: 'أحدث طويل الدعم', icon: Terminal, iconColor: 'text-orange-500', bgColor: 'bg-orange-500/10' },
  { id: 'ubuntu-22', label: 'Ubuntu 22.04 LTS', version: 'مستقر ومختبر', icon: Terminal, iconColor: 'text-orange-500', bgColor: 'bg-orange-500/10' },
  { id: 'debian-12', label: 'Debian 12', version: 'خفيف وآمن', icon: Shield, iconColor: 'text-purple-600', bgColor: 'bg-purple-600/10' },
  { id: 'almalinux-9', label: 'AlmaLinux 9', version: 'مؤسسي RHEL متوافق', icon: Crown, iconColor: 'text-sky-500', bgColor: 'bg-sky-500/10' },
  { id: 'rocky-9', label: 'Rocky Linux 9', version: 'إنتاجي ومستقر', icon: Server, iconColor: 'text-teal-500', bgColor: 'bg-teal-500/10' },
  { id: 'docker', label: 'Docker Ready', version: 'حاويات جاهزة', icon: Box, iconColor: 'text-blue-500', bgColor: 'bg-blue-500/10' },
];

const datacenters = [
  {
    country: 'فرنسا',
    locations: ['Gravelines', 'Strasbourg', 'Roubaix'],
    latency: '45-55ms',
    details: 'مراكز بيانات أوروبية عالية الاعتمادية بربط شبكي مباشر ومستقر مع مصر',
  },
  {
    country: 'ألمانيا',
    locations: ['Frankfurt', 'Limburg'],
    latency: '55-65ms',
    details: 'مركز مالي أوروبي، اتصال DE-CIX، وقت تشغيل 99.99%',
  },
  {
    country: 'بولندا',
    locations: ['Warsaw'],
    latency: '60-70ms',
    details: 'بوابة أوروبا الشرقية، شبكة حديثة، تكلفة تشغيل محسّنة',
  },
];

export function Infrastructure() {
  return (
    <section id='infrastructure' className='py-16 lg:py-24 bg-navy text-navy-foreground' aria-labelledby='infrastructure-title'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mx-auto text-center mb-16'>
          <h2 id='infrastructure-title' className='text-3xl sm:text-4xl font-bold text-navy-foreground mb-4'>
            البنية <span className='text-primary'>التحتية</span> وأنظمة التشغيل
          </h2>
          <p className='text-lg text-navy-foreground/70'>
            مراكز بيانات أوروبية من الدرجة الأولى، وأنظمة تشغيل جاهزة للإنتاج
          </p>
        </div>

        {/* Supported Operating Systems Strip */}
        <div className='mb-16'>
          <h3 className='text-xl font-semibold text-navy-foreground mb-8 text-center'>
            أنظمة التشغيل المدعومة
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 min-w-0 max-w-full'>
            {osList.map((os) => (
              <Card
                key={os.id}
                variant='outlined'
                padding='md'
                className='border-navy-border bg-navy/50 hover:border-primary/30 transition-colors text-center min-w-0'
              >
                <div className='w-14 h-14 rounded-lg mx-auto mb-3 flex items-center justify-center'>
                  <div className={`${os.bgColor} w-10 h-10 rounded-lg flex items-center justify-center`} aria-hidden='true'>
                    <os.icon className={`${os.iconColor} h-6 w-6`} aria-hidden='true' />
                  </div>
                </div>
                <h4 className='font-semibold text-navy-foreground mb-1'>{os.label}</h4>
                <p className='text-sm text-navy-foreground/60'>{os.version}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* European Datacenters Overview */}
        <div>
          <h3 className='text-xl font-semibold text-navy-foreground mb-8 text-center'>
            مراكز البيانات الأوروبية
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 min-w-0 max-w-full'>
            {datacenters.map((dc, index) => (
              <Card
                key={dc.country}
                variant='outlined'
                padding='lg'
                className='border-navy-border bg-navy/50 hover:border-primary/30 transition-colors min-w-0'
              >
                <div className='flex items-center gap-3 mb-4'>
                  <MapPin className='h-6 w-6 text-primary' aria-hidden='true' />
                  <div>
                    <h4 className='text-lg font-semibold text-navy-foreground'>{dc.country}</h4>
                    <p className='text-sm text-navy-foreground/60'>{dc.locations.join(' / ')}</p>
                  </div>
                </div>
                <div className='space-y-3 mb-6'>
                  <div className='flex items-center gap-2 text-sm text-navy-foreground/70'>
                    <CheckCircle className='h-4 w-4 text-emerald-400 flex-shrink-0' aria-hidden='true' />
                    <span>زمن انتقال إلى مصر: <span className='font-mono tabular-nums text-navy-foreground'>{dc.latency}</span></span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-navy-foreground/70'>
                    <CheckCircle className='h-4 w-4 text-emerald-400 flex-shrink-0' aria-hidden='true' />
                    <span>عزل KVM كامل</span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-navy-foreground/70'>
                    <CheckCircle className='h-4 w-4 text-emerald-400 flex-shrink-0' aria-hidden='true' />
                    <span>حماية DDoS Layer 3/4/7</span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-navy-foreground/70'>
                    <CheckCircle className='h-4 w-4 text-emerald-400 flex-shrink-0' aria-hidden='true' />
                    <span>تخزين NVMe RAID-10</span>
                  </div>
                </div>
                <p className='text-sm text-navy-foreground/60 leading-relaxed'>{dc.details}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}